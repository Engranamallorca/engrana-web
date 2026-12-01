import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/client";
import { requireEnv } from "@/lib/env";
import { createBillingDeps } from "@/lib/billing/deps";
import { processStripeEvent } from "@/lib/billing/webhook-handler";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Webhook de Stripe: verifica la firma, es idempotente (stripe_events) y
 * delega en processStripeEvent. Responde 500 si algo falla para que
 * Stripe reintente.
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "missing_signature" }, { status: 400 });

  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      requireEnv("STRIPE_WEBHOOK_SECRET"),
    );
  } catch {
    return NextResponse.json({ error: "invalid_signature" }, { status: 400 });
  }

  try {
    const result = await processStripeEvent(event, createBillingDeps());
    return NextResponse.json({ received: true, ...result });
  } catch (err) {
    console.error("[stripe-webhook]", event.type, event.id, err);
    return NextResponse.json({ error: "processing_failed" }, { status: 500 });
  }
}
