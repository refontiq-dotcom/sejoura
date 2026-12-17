import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getValidAdCampaignAmounts } from "@/lib/ads";
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const advertisementId = typeof body.advertisementId === "string" ? body.advertisementId : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";

  if (!advertisementId) {
    return NextResponse.json({ error: "Identifiant de publicité manquant." }, { status: 400 });
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (!digitsOnly || digitsOnly.length < 8) {
    return NextResponse.json(
      { error: "Veuillez renseigner le numéro Wave ayant servi au paiement." },
      { status: 400 }
    );
  }

  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    return NextResponse.json({ error: "Vous devez être connecté." }, { status: 401 });
  }

  const admin = createAdminClient();
  const { data: userData } = await admin
    .from("users")
    .select("id, tenant_id, role")
    .eq("auth_user_id", session.user.id)
    .maybeSingle();

  if (!userData?.tenant_id || userData.role !== "admin_residence") {
    return NextResponse.json(
      { error: "Accès réservé à l'administrateur de l'établissement." },
      { status: 403 }
    );
  }

  const { data: ad } = await admin
    .from("advertisements")
    .select("*")
    .eq("id", advertisementId)
    .eq("tenant_id", userData.tenant_id)
    .maybeSingle();

  if (!ad) {
    return NextResponse.json({ error: "Publicité introuvable." }, { status: 404 });
  }

  if (ad.status === "active") {
    return NextResponse.json({ error: "Cette publicité est déjà active." }, { status: 409 });
  }

  // Tarif plein et tarif remisé Entreprise acceptés : le forfait a pu changer
  // entre la création de la campagne et la déclaration du paiement.
  const validAmounts = getValidAdCampaignAmounts(ad.duration_days);
  if (validAmounts.length === 0 || !validAmounts.includes(ad.amount)) {
    return NextResponse.json({ error: "Montant de campagne invalide." }, { status: 400 });
  }

  const { data: existing } = await admin
    .from("advertisement_payment_requests")
    .select("id")
    .eq("advertisement_id", advertisementId)
    .eq("status", "pending")
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ success: true, alreadyPending: true, requestId: existing.id });
  }

  const { error: adUpdateError } = await admin
    .from("advertisements")
    .update({ status: "pending_payment", sender_phone: phone })
    .eq("id", advertisementId)
    .eq("tenant_id", userData.tenant_id);

  if (adUpdateError) {
    return NextResponse.json({ error: "Impossible de mettre à jour la publicité." }, { status: 500 });
  }

  const { data: requestRow, error: reqError } = await admin
    .from("advertisement_payment_requests")
    .insert({
      tenant_id: userData.tenant_id,
      advertisement_id: advertisementId,
      amount: ad.amount,
      duration_days: ad.duration_days,
      status: "pending",
      requested_by: userData.id,
      sender_phone: phone,
      notes: "Paiement déclaré par le gérant après paiement Wave d'une publicité",
    })
    .select()
    .single();

  if (reqError || !requestRow) {
    return NextResponse.json(
      { error: "L'action a échoué : enregistrer la demande de paiement." },
      { status: 500 }
    );
  }

  const { data: tenant } = await admin
    .from("tenants")
    .select("company_name, contact_name")
    .eq("id", userData.tenant_id)
    .maybeSingle();

  const companyName = tenant?.company_name ?? "Un établissement";
  return NextResponse.json({ success: true, alreadyPending: false, requestId: requestRow.id });
}
