import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { normalizeAccommodationType } from "@/lib/trouvetou/category";
import { getCountryByNameOrCode } from "@/lib/countries";
export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Vous devez être connecté pour finaliser l'inscription." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      fullName,
      residenceName,
      residenceType,
      residenceLocation,
      country = "Côte d'Ivoire",
      phone = "",
    } = body;

    const email = user.email?.trim();
    if (!email || !fullName?.trim() || !residenceName?.trim() || !residenceType?.trim() || !residenceLocation?.trim() || !country?.trim()) {
      return NextResponse.json(
        { error: "Tous les champs requis doivent être renseignés." },
        { status: 400 }
      );
    }

    const countryConfig = getCountryByNameOrCode(country);
    const countryName = countryConfig?.name ?? country;

    // Type d'établissement normalisé — détermine la catégorie de l'annonce
    // sur Trouvetou ('bnb' → residence, 'hotel' → hotel ; clients en cache
    // envoyant encore 'bnb' sont acceptés).
    const accommodationType = normalizeAccommodationType(residenceType);

    const admin = createAdminClient();

    // Profil applicatif existant (créé par le trigger handle_new_user à
    // l'inscription, ou par une étape 2 déjà partielle).
    const { data: existingUser } = await admin
      .from("users")
      .select("id, tenant_id")
      .eq("auth_user_id", user.id)
      .maybeSingle();

    // Espace déjà en cours de création : profil rattaché à un tenant, OU tenant
    // orphelin laissé par une tentative interrompue (rollback inabouti). On
    // reprend l'existant pour être strictement idempotent et ne jamais violer
    // la contrainte UNIQUE sur tenants.contact_email.
    let tenantId = existingUser?.tenant_id ?? null;
    if (!tenantId) {
      const { data: orphanTenants, error: orphanError } = await admin
        .from("tenants")
        .select("id")
        .eq("contact_email", email)
        .limit(1);
      if (orphanError) {
        console.error("register: orphan tenant lookup failed", orphanError);
      } else if (orphanTenants && orphanTenants.length > 0) {
        tenantId = orphanTenants[0].id;
      }
    }

    const accommodationPayload = {
      tenant_id: tenantId,
      name: residenceName,
      accommodation_type: accommodationType,
      address: residenceLocation,
      city: residenceLocation,
      country: countryName,
      currency: countryConfig?.currency ?? "XOF",
      currency_symbol: countryConfig?.currencySymbol ?? "FCFA",
      phone_code: countryConfig?.phoneCode ?? "+225",
      language: countryConfig?.defaultLang ?? "fr",
      contact_phone: phone,
      total_rooms: 0,
      is_active: true,
    };

    const profilePayload = {
      tenant_id: tenantId,
      auth_user_id: user.id,
      role: "admin_residence" as const,
      full_name: fullName,
      phone,
      email,
      is_active: true,
      activated_at: new Date().toISOString(),
    };

    const upsertUserProfile = async (targetTenantId: string) => {
      const payload = { ...profilePayload, tenant_id: targetTenantId };
      const { error: userError } = existingUser
        ? await admin.from("users").update(payload).eq("id", existingUser.id)
        : await admin.from("users").insert(payload);
      if (userError) {
        console.error("register: upsert user profile failed", userError);
        return NextResponse.json(
          { error: "Erreur lors de la création du profil utilisateur. Veuillez réessayer." },
          { status: 500 }
        );
      }
      return null;
    };

    // ── Reprise idempotente : l'espace (tenant) existe déjà ──
    const recoverTenant = async (targetTenantId: string) => {
      const { data: existingAccommodation, error: accommodationLookupError } = await admin
        .from("accommodations")
        .select("id")
        .eq("tenant_id", targetTenantId)
        .limit(1)
        .maybeSingle();

      if (accommodationLookupError) {
        console.error("register: accommodation lookup failed", accommodationLookupError);
        return NextResponse.json({ error: "Impossible de vérifier votre établissement existant." }, { status: 500 });
      }

      let accommodationId = existingAccommodation?.id ?? null;
      if (!accommodationId) {
        const { data: accommodation, error: accommodationError } = await admin
          .from("accommodations")
          .insert({ ...accommodationPayload, tenant_id: targetTenantId })
          .select("id")
          .single();
        if (accommodationError || !accommodation) {
          console.error("register: create accommodation failed", accommodationError);
          return NextResponse.json({ error: "Impossible de finaliser la création de l'établissement." }, { status: 500 });
        }
        accommodationId = accommodation.id;
      }

      // Rattacher / réparer le profil applicatif au tenant récupéré.
      const profileError = await upsertUserProfile(targetTenantId);
      if (profileError) return profileError;

      return { tenantId: targetTenantId, accommodationId };
    };

    if (tenantId) {
      const result = await recoverTenant(tenantId);
      if (result instanceof NextResponse) return result;
      return NextResponse.json({ success: true, ...result });
    }

    // ── Création complète d'un espace neuf ──
    // 1. Tenant
    const { data: tenantData, error: tenantError } = await admin
      .from("tenants")
      .insert({
        company_name: residenceName,
        contact_name: fullName,
        contact_email: email,
        contact_phone: phone,
        city: residenceLocation,
        address: residenceLocation,
        country: countryName,
      })
      .select()
      .single();

    if (tenantError || !tenantData) {
      // Si un tenant existe déjà pour cet email (course entre deux requêtes ou
      // orphelin non détecté), on bascule sur la reprise idempotente.
      const { data: existingTenant } = await admin
        .from("tenants")
        .select("id")
        .eq("contact_email", email)
        .limit(1)
        .maybeSingle();
      if (existingTenant) {
        const result = await recoverTenant(existingTenant.id);
        if (result instanceof NextResponse) return result;
        return NextResponse.json({ success: true, ...result });
      }
      console.error("register: create tenant failed", tenantError);
      return NextResponse.json(
        { error: "Erreur lors de la création de l'espace. Veuillez réessayer." },
        { status: 500 }
      );
    }

    const newTenantId = tenantData.id;

    // 2. Établissement (première résidence)
    const { data: accommodationData, error: accError } = await admin.from("accommodations").insert({
      tenant_id: newTenantId,
      name: residenceName,
      accommodation_type: accommodationType,
      address: residenceLocation,
      city: residenceLocation,
      country: countryName,
      currency: countryConfig?.currency ?? "XOF",
      currency_symbol: countryConfig?.currencySymbol ?? "FCFA",
      phone_code: countryConfig?.phoneCode ?? "+225",
      language: countryConfig?.defaultLang ?? "fr",
      total_rooms: 0,
      is_active: true,
    }).select("id").single();

    if (accError || !accommodationData) {
      console.error("register: create accommodation failed", accError);
      await admin.from("tenants").delete().eq("id", newTenantId);
      return NextResponse.json(
        { error: "Erreur lors de la création de l'établissement. Veuillez réessayer." },
        { status: 500 }
      );
    }

    // 4. Profil applicatif
    const profileError = await upsertUserProfile(newTenantId);
    if (profileError) return profileError;

    return NextResponse.json({ success: true, tenantId: newTenantId, accommodationId: accommodationData.id });
  } catch (error) {
    console.error("register: unexpected error", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue. Veuillez réessayer plus tard." },
      { status: 500 }
    );
  }
}
