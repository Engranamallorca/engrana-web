import "server-only";
import Stripe from "stripe";
import { requireEnv } from "@/lib/env";

let stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripe) {
    stripe = new Stripe(requireEnv("STRIPE_SECRET_KEY"), {
      appInfo: { name: "Engrana App" },
      maxNetworkRetries: 2,
    });
  }
  return stripe;
}

export function stripeDashboardUrl(path: string, livemode: boolean): string {
  return `https://dashboard.stripe.com${livemode ? "" : "/test"}${path}`;
}

export function isLiveKey(): boolean {
  return (process.env.STRIPE_SECRET_KEY ?? "").startsWith("sk_live_");
}
