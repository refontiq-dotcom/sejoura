import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyWaveSignature } from "@/lib/wave";
import { checkRateLimit, getRateLimitKey } from "@/lib/rate-limit";

// Rate limit: max 30 requests per minute per IP to prevent DoS/spam on webhook endpoint
const WEBHOOK_RATE_LIMIT_REQUESTS = 30;
const WEBHOOK_RATE_LIMIT_WINDOW = "1 m";

function rpcErrorStatus(message: string) {
  if (
    message.includes("WAVE_EVENT_ID_REQUIRED") ||
    message.includes("WAVE_SUBSCRIPTION_REQUIRED") ||
    message.includes("WAVE_AMOUNT_INVALID") ||
    message.includes("WAVE_CURRENCY_INVALID") ||
    message.includes("WAVE_AMOUNT_MISMATCH")
  ) {
    return 400;
  }

  if (message.includes("WAVE_SUBSCRIPTION_NOT_FOUND")) {
    return 404;
  }

  return 500;
}

export async function POST(request: Request) {
  const signatureHeader = request.headers.get("Wave-Signature");
  const webhookSecret = process.env.WAVE_WEBHOOK_SECRET;

  if (!signatureHeader || !webhookSecret) {
    return NextResponse.json(
      { error: "Signature Wave manquante ou configuration Webhook absente." },
      { status: 400 }
    );
  }

  const payload = await request.text();

  if (!verifyWaveSignature(payload, signatureHeader, webhookSecret)) {
    return NextResponse.json(
      { error: "Signature Wave invalide." },
      { status: 400 }
    );
  }

  // Rate limit to prevent DoS/spam attacks on webhook endpoint
  try {
    const rl = await checkRateLimit("wave-webhook", getRateLimitKey(request), WEBHOOK_RATE_LIMIT_REQUESTS, WEBHOOK_RATE_LIMIT_WINDOW);
    if (!rl.success) {
      const retryAfter = Math.max(1, Math.ceil((rl.reset - Date.now()) / 1000));
      return NextResponse.json(
        { error: "Trop de requêtes. Réessayez plus tard." },
        { status: 429, headers: { "Retry-After": String(retryAfter) } }
      );
    }
  } catch {
    // If Redis is unavailable, allow request (fail open for webhooks)
    // Signature verification already provides primary security
  }

  let event: unknown;
  try {
    event = JSON.parse(payload);
  } catch {
    return NextResponse.json(
      { error: "Payload JSON invalide." },
      { status: 400 }
    );
  }

  const eventRecord = event as {
    id?: unknown;
    type?: unknown;
    data?: {
      object?: {
        id?: unknown;
        client_reference?: unknown;
        amount?: unknown;
        amount_subtotal?: unknown;
        currency?: unknown;
      };
    };
  };

  const eventId = typeof eventRecord.id === "string" ? eventRecord.id.trim() : "";
  const eventType =
    typeof eventRecord.type === "string" ? eventRecord.type.trim() : "";

  if (!eventId || !eventType) {
    return NextResponse.json(
      { error: "Identifiant ou type d'événement manquant." },
      { status: 400 }
    );
  }

  const checkout = eventRecord.data?.object;
  const subscriptionId =
    typeof checkout?.client_reference === "string"
      ? checkout.client_reference.trim()
      : "";

  const rawAmount = checkout?.amount ?? checkout?.amount_subtotal;
  const amount =
    typeof rawAmount === "number"
      ? rawAmount
      : typeof rawAmount === "string"
        ? Number(rawAmount)
        : NaN;

  const currency =
    typeof checkout?.currency === "string"
      ? checkout.currency.toUpperCase()
      : "";

  const checkoutId =
    typeof checkout?.id === "string" ? checkout.id.trim() : "";

  if (eventType === "checkout.session.completed") {
    if (!subscriptionId) {
      return NextResponse.json(
        { error: "Référence d'abonnement manquante." },
        { status: 400 }
      );
    }

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Montant Wave invalide." },
        { status: 400 }
      );
    }

    if (currency !== "XOF") {
      return NextResponse.json(
        { error: "Devise Wave invalide." },
        { status: 400 }
      );
    }
  }

  const admin = createAdminClient();

  const { data, error } = await admin.rpc("process_wave_checkout_webhook", {
    p_event_id: eventId,
    p_event_type: eventType,
    p_subscription_id: subscriptionId || null,
    p_checkout_id: checkoutId || null,
    p_amount: Number.isSafeInteger(amount) ? amount : null,
    p_currency: currency || null,
  });

  if (error) {
    console.error("wave webhook processing:", error);
    return NextResponse.json(
      { error: "Impossible de traiter l'événement Wave." },
      { status: rpcErrorStatus(error.message || "") }
    );
  }

  if (eventType !== "checkout.session.completed" || data?.ignored) {
    return NextResponse.json({ received: true });
  }

  if (data?.duplicate) {
    return NextResponse.json({ received: true });
  }

  return NextResponse.json({ received: true });
}
