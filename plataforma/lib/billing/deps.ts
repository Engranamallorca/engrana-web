import "server-only";
import { env } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/client";
import { createNotifier } from "@/lib/notifications/dispatch";
import { createSupabaseBillingRepo } from "./supabase-repo";
import type { BillingDeps } from "./types";

/** Dependencias reales (Supabase service_role + Stripe + Postmark). */
export function createBillingDeps(): BillingDeps & { notifier: ReturnType<typeof createNotifier> } {
  const db = createAdminClient();
  const stripe = getStripe();
  return {
    repo: createSupabaseBillingRepo(db),
    stripe: {
      retrieveSubscription: (id) => stripe.subscriptions.retrieve(id),
    },
    notifier: createNotifier(db),
    now: () => new Date(),
    graceDays: env().BILLING_GRACE_DAYS,
  };
}
