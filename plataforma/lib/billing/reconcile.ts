/**
 * Reconciliación diaria con Stripe por si se perdió algún webhook.
 * Para cada organización con suscripción, compara el estado real en
 * Stripe con el nuestro y aplica los mismos manejadores que el webhook.
 */
import type Stripe from "stripe";
import { applyStripeEvent } from "./webhook-handler";
import type { BillingDeps, OrgRecord } from "./types";

export interface ReconcileGateway {
  listOrgsWithSubscription(): Promise<OrgRecord[]>;
  retrieveSubscription(id: string): Promise<Stripe.Subscription | null>;
  latestInvoice(sub: Stripe.Subscription): Promise<Stripe.Invoice | null>;
}

export interface ReconcileReport {
  checked: number;
  changed: Array<{ organizationId: string; action: string }>;
  errors: Array<{ organizationId: string; message: string }>;
}

function synthetic(type: string, object: unknown): Stripe.Event {
  return {
    id: `reconcile_${type}_${Date.now()}`,
    object: "event",
    type,
    data: { object },
  } as unknown as Stripe.Event;
}

export async function reconcileWithStripe(
  deps: BillingDeps,
  gw: ReconcileGateway,
): Promise<ReconcileReport> {
  const report: ReconcileReport = { checked: 0, changed: [], errors: [] };
  const orgs = await gw.listOrgsWithSubscription();

  for (const org of orgs) {
    report.checked++;
    try {
      const sub = await gw.retrieveSubscription(org.stripe_subscription_id!);
      if (!sub || sub.status === "canceled" || sub.status === "incomplete_expired") {
        if (sub) {
          await applyStripeEvent(synthetic("customer.subscription.deleted", sub), deps);
          report.changed.push({ organizationId: org.id, action: "subscription_deleted" });
        }
        continue;
      }

      // Módulos y asientos (idempotente).
      await applyStripeEvent(synthetic("customer.subscription.updated", sub), deps);

      const current = (await deps.repo.findOrgById(org.id)) ?? org;
      const unpaid = sub.status === "past_due" || sub.status === "unpaid";

      if (unpaid && current.status === "active") {
        const inv = await gw.latestInvoice(sub);
        if (inv && inv.status === "open") {
          await applyStripeEvent(synthetic("invoice.payment_failed", inv), deps);
          report.changed.push({ organizationId: org.id, action: "payment_failed" });
        }
      } else if (!unpaid && (current.status === "past_due" || current.status === "locked")) {
        const inv = await gw.latestInvoice(sub);
        if (inv && inv.status === "paid") {
          await applyStripeEvent(synthetic("invoice.paid", inv), deps);
          report.changed.push({ organizationId: org.id, action: "reactivated" });
        }
      }
    } catch (err) {
      report.errors.push({ organizationId: org.id, message: (err as Error).message });
    }
  }
  return report;
}
