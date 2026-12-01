import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import { env } from "@/lib/env";
import { isCronAuthorized } from "@/lib/cron-auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/client";
import { createBillingDeps } from "@/lib/billing/deps";
import { reconcileWithStripe } from "@/lib/billing/reconcile";
import type { OrgRecord } from "@/lib/billing/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Tarea diaria (la llama pg_cron vía pg_net, ver migración 0005):
 *  1. Bloqueos por gracia vencida (por si el job SQL no corrió).
 *  2. Reconciliación con Stripe (webhooks perdidos).
 *  3. Reenvío de avisos al superadmin pendientes.
 */
export async function POST(request: NextRequest) {
  if (!isCronAuthorized(request.headers.get("authorization"), env().CRON_SECRET)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = createAdminClient();
  const deps = createBillingDeps();
  const stripe = getStripe();

  const maintenance = await db.rpc("billing_daily_maintenance");

  const report = await reconcileWithStripe(deps, {
    async listOrgsWithSubscription() {
      const { data } = await db
        .from("organizations")
        .select(
          "id, name, status, grace_until, canceled_at, stripe_customer_id, stripe_subscription_id",
        )
        .not("stripe_subscription_id", "is", null);
      return (data ?? []) as OrgRecord[];
    },
    async retrieveSubscription(id) {
      try {
        return await stripe.subscriptions.retrieve(id);
      } catch (err) {
        if ((err as { code?: string }).code === "resource_missing") return null;
        throw err;
      }
    },
    async latestInvoice(sub: Stripe.Subscription) {
      const id =
        typeof sub.latest_invoice === "string" ? sub.latest_invoice : sub.latest_invoice?.id;
      return id ? stripe.invoices.retrieve(id) : null;
    },
  });

  const pendingSent = await deps.notifier.dispatchPending();

  return NextResponse.json({
    maintenance: maintenance.data ?? null,
    reconcile: report,
    notifications: pendingSent,
  });
}
