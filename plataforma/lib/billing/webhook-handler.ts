/**
 * Lógica del webhook de Stripe, independiente de Next y de Supabase.
 * El route handler verifica la firma y llama a processStripeEvent().
 *
 * Idempotencia: cada event.id se registra en stripe_events antes de
 * procesarse; si el proceso falla, se libera para que Stripe reintente.
 */
import type Stripe from "stripe";
import type { ModuleKey } from "@/config/modules";
import { isModuleRowEnabled } from "@/lib/entitlements-core";
import { idOf, subscriptionOrgId, syncSubscription, type SyncResult } from "./subscription-sync";
import type { BillingDeps, NotificationPayload, NotificationType, OrgRecord } from "./types";

export const HANDLED_EVENTS = [
  "checkout.session.completed",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "invoice.paid",
  "invoice.payment_failed",
] as const;

export type ProcessResult =
  | { status: "processed"; organizationId: string | null }
  | { status: "duplicate" }
  | { status: "ignored"; reason: string };

export async function processStripeEvent(
  event: Stripe.Event,
  deps: BillingDeps,
): Promise<ProcessResult> {
  if (!(HANDLED_EVENTS as readonly string[]).includes(event.type)) {
    return { status: "ignored", reason: "unhandled_type" };
  }

  const claimed = await deps.repo.claimEvent(event.id, event.type);
  if (!claimed) return { status: "duplicate" };

  try {
    const result = await dispatch(event, deps);
    return result;
  } catch (err) {
    await deps.repo.releaseEvent(event.id);
    throw err;
  }
}

/** Aplica un evento sin control de idempotencia (lo usa también la reconciliación). */
export async function applyStripeEvent(
  event: Stripe.Event,
  deps: BillingDeps,
): Promise<ProcessResult> {
  return dispatch(event, deps);
}

async function dispatch(event: Stripe.Event, deps: BillingDeps): Promise<ProcessResult> {
  switch (event.type) {
    case "checkout.session.completed":
      return onCheckoutCompleted(event.data.object, deps);
    case "customer.subscription.created":
      return onSubscriptionChanged(event.data.object, "created", deps);
    case "customer.subscription.updated":
      return onSubscriptionChanged(event.data.object, "updated", deps);
    case "customer.subscription.deleted":
      return onSubscriptionDeleted(event.data.object, deps);
    case "invoice.paid":
      return onInvoicePaid(event.data.object, deps);
    case "invoice.payment_failed":
      return onInvoicePaymentFailed(event.data.object, deps);
    default:
      return { status: "ignored", reason: "unhandled_type" };
  }
}

// ---------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------

async function resolveOrg(
  deps: BillingDeps,
  opts: { orgId?: string | null; customerId?: string | null },
): Promise<OrgRecord | null> {
  if (opts.orgId) {
    const org = await deps.repo.findOrgById(opts.orgId);
    if (org) return org;
  }
  if (opts.customerId) return deps.repo.findOrgByCustomerId(opts.customerId);
  return null;
}

async function notify(
  deps: BillingDeps,
  type: NotificationType,
  org: OrgRecord,
  payload: Omit<NotificationPayload, "organization_name">,
) {
  const id = await deps.repo.insertNotification({
    type,
    organization_id: org.id,
    payload: { organization_name: org.name, ...payload },
  });
  await deps.notifier.dispatch(id);
}

function modulesPayload(sync: SyncResult, keys?: ModuleKey[]) {
  const lines = keys ? sync.lines.filter((l) => keys.includes(l.key)) : sync.lines;
  return {
    modules: lines.map((l) => ({ key: l.key, seats: l.seats })),
    seats_total: lines.reduce((s, l) => s + l.seats, 0),
    monthly_amount_cents: sync.monthlyAmountCents,
    currency: sync.currency,
  };
}

function invoiceSubscriptionId(invoice: Stripe.Invoice): string | null {
  return idOf(invoice.parent?.subscription_details?.subscription ?? null);
}

function invoiceOrgId(invoice: Stripe.Invoice): string | null {
  return (
    invoice.parent?.subscription_details?.metadata?.organization_id ||
    invoice.metadata?.organization_id ||
    null
  );
}

// ---------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------

async function onCheckoutCompleted(
  session: Stripe.Checkout.Session,
  deps: BillingDeps,
): Promise<ProcessResult> {
  if (session.mode !== "subscription") return { status: "ignored", reason: "not_subscription" };
  const org = await resolveOrg(deps, {
    orgId: session.client_reference_id ?? session.metadata?.organization_id ?? null,
    customerId: idOf(session.customer),
  });
  if (!org) return { status: "ignored", reason: "organization_not_found" };

  const subscriptionId = idOf(session.subscription);
  const customerId = idOf(session.customer);
  const patch: Parameters<typeof deps.repo.updateOrg>[1] = {};
  if (customerId && org.stripe_customer_id !== customerId) patch.stripe_customer_id = customerId;
  if (subscriptionId && org.stripe_subscription_id !== subscriptionId) {
    patch.stripe_subscription_id = subscriptionId;
  }
  if (Object.keys(patch).length > 0) await deps.repo.updateOrg(org.id, patch);

  if (subscriptionId) {
    const sub = await deps.stripe.retrieveSubscription(subscriptionId);
    await syncSubscription(deps.repo, { ...org, ...patch }, sub, deps.now());
  }

  await deps.repo.insertAudit({
    actor_user_id: null,
    organization_id: org.id,
    action: "billing.checkout_completed",
    details: { session_id: session.id, subscription_id: subscriptionId },
  });
  return { status: "processed", organizationId: org.id };
}

async function onSubscriptionChanged(
  sub: Stripe.Subscription,
  kind: "created" | "updated",
  deps: BillingDeps,
): Promise<ProcessResult> {
  const org = await resolveOrg(deps, {
    orgId: subscriptionOrgId(sub),
    customerId: idOf(sub.customer),
  });
  if (!org) return { status: "ignored", reason: "organization_not_found" };

  const now = deps.now();
  const patch: Parameters<typeof deps.repo.updateOrg>[1] = {};
  const customerId = idOf(sub.customer);
  if (customerId && org.stripe_customer_id !== customerId) patch.stripe_customer_id = customerId;
  if (
    sub.status !== "canceled" &&
    sub.status !== "incomplete_expired" &&
    org.stripe_subscription_id !== sub.id
  ) {
    patch.stripe_subscription_id = sub.id;
  }
  // Una organización dada de baja que vuelve a contratar se reactiva.
  if (org.status === "canceled" && (sub.status === "active" || sub.status === "trialing")) {
    patch.status = "active";
    patch.canceled_at = null;
    patch.scheduled_deletion_at = null;
  }
  if (Object.keys(patch).length > 0) await deps.repo.updateOrg(org.id, patch);
  const current: OrgRecord = { ...org, ...patch };

  const sync = await syncSubscription(deps.repo, current, sub, now);

  await deps.repo.insertAudit({
    actor_user_id: null,
    organization_id: org.id,
    action: `billing.subscription_${kind}`,
    details: {
      subscription_id: sub.id,
      status: sub.status,
      added: sync.addedKeys,
      removed: sync.removedKeys,
      seat_changes: sync.seatChanges,
      cancel_at_period_end: sub.cancel_at_period_end,
    },
  });

  if (kind === "created" && sync.lines.length > 0 && sub.status !== "incomplete") {
    await notify(deps, "new_sale", current, modulesPayload(sync));
  } else if (kind === "updated" && sync.addedKeys.length > 0) {
    await notify(deps, "module_added", current, modulesPayload(sync, sync.addedKeys));
  }

  return { status: "processed", organizationId: org.id };
}

async function onSubscriptionDeleted(
  sub: Stripe.Subscription,
  deps: BillingDeps,
): Promise<ProcessResult> {
  const org = await resolveOrg(deps, {
    orgId: subscriptionOrgId(sub),
    customerId: idOf(sub.customer),
  });
  if (!org) return { status: "ignored", reason: "organization_not_found" };
  const now = deps.now();

  const modules = await deps.repo.listOrgModules(org.id);
  const itemIds = new Set(sub.items.data.map((i) => i.id));
  const canceledKeys: ModuleKey[] = [];
  for (const m of modules) {
    if (m.source !== "stripe" || m.status === "canceled") continue;
    if (m.stripe_subscription_item_id && !itemIds.has(m.stripe_subscription_item_id)) continue;
    canceledKeys.push(m.module_key);
    await deps.repo.upsertOrgModule({ ...m, status: "canceled", cancel_at_period_end: false });
  }

  const remaining = (await deps.repo.listOrgModules(org.id)).filter((m) =>
    isModuleRowEnabled(m, { status: "active", grace_until: null }, now),
  );

  const patch: Parameters<typeof deps.repo.updateOrg>[1] = {};
  if (org.stripe_subscription_id === sub.id) patch.stripe_subscription_id = null;
  if (remaining.length === 0) {
    patch.status = "canceled";
    patch.canceled_at = now.toISOString();
    patch.grace_until = null;
  }
  if (Object.keys(patch).length > 0) await deps.repo.updateOrg(org.id, patch);

  await deps.repo.insertAudit({
    actor_user_id: null,
    organization_id: org.id,
    action: "billing.subscription_deleted",
    details: {
      subscription_id: sub.id,
      canceled_modules: canceledKeys,
      organization_canceled: remaining.length === 0,
    },
  });
  await notify(deps, "canceled", org, {
    modules: canceledKeys.map((key) => ({
      key,
      seats: modules.find((m) => m.module_key === key)?.seats ?? 0,
    })),
  });

  return { status: "processed", organizationId: org.id };
}

async function onInvoicePaymentFailed(
  invoice: Stripe.Invoice,
  deps: BillingDeps,
): Promise<ProcessResult> {
  const org = await resolveOrg(deps, {
    orgId: invoiceOrgId(invoice),
    customerId: idOf(invoice.customer),
  });
  if (!org) return { status: "ignored", reason: "organization_not_found" };
  const now = deps.now();

  const firstFailure = org.status === "active";
  if (firstFailure) {
    const graceUntil = new Date(now.getTime() + deps.graceDays * 24 * 60 * 60 * 1000).toISOString();
    await deps.repo.updateOrg(org.id, { status: "past_due", grace_until: graceUntil });
    const modules = await deps.repo.listOrgModules(org.id);
    for (const m of modules) {
      if (m.source === "stripe" && m.status === "active") {
        await deps.repo.upsertOrgModule({ ...m, status: "past_due" });
      }
    }
    await deps.repo.insertAudit({
      actor_user_id: null,
      organization_id: org.id,
      action: "billing.payment_failed",
      details: { invoice_id: invoice.id, amount_due: invoice.amount_due, grace_until: graceUntil },
    });
    await notify(deps, "payment_failed", org, {
      amount_cents: invoice.amount_due,
      currency: invoice.currency,
      grace_until: graceUntil,
      attempt_count: invoice.attempt_count,
      invoice_id: invoice.id,
    });
  } else {
    // Reintento fallido: la gracia no se amplía.
    await deps.repo.insertAudit({
      actor_user_id: null,
      organization_id: org.id,
      action: "billing.payment_retry_failed",
      details: {
        invoice_id: invoice.id,
        amount_due: invoice.amount_due,
        attempt_count: invoice.attempt_count,
        org_status: org.status,
      },
    });
  }

  return { status: "processed", organizationId: org.id };
}

async function onInvoicePaid(invoice: Stripe.Invoice, deps: BillingDeps): Promise<ProcessResult> {
  const org = await resolveOrg(deps, {
    orgId: invoiceOrgId(invoice),
    customerId: idOf(invoice.customer),
  });
  if (!org) return { status: "ignored", reason: "organization_not_found" };

  if (org.status === "past_due" || org.status === "locked") {
    await deps.repo.updateOrg(org.id, { status: "active", grace_until: null });
    const modules = await deps.repo.listOrgModules(org.id);
    for (const m of modules) {
      if (m.source === "stripe" && (m.status === "past_due" || m.status === "locked")) {
        await deps.repo.upsertOrgModule({ ...m, status: "active" });
      }
    }
    await deps.repo.insertAudit({
      actor_user_id: null,
      organization_id: org.id,
      action: "billing.reactivated",
      details: {
        invoice_id: invoice.id,
        amount_paid: invoice.amount_paid,
        previous_status: org.status,
      },
    });
    await notify(deps, "reactivated", org, {
      amount_cents: invoice.amount_paid,
      currency: invoice.currency,
      previous_status: org.status,
    });
  } else {
    await deps.repo.insertAudit({
      actor_user_id: null,
      organization_id: org.id,
      action: "billing.invoice_paid",
      details: {
        invoice_id: invoice.id,
        amount_paid: invoice.amount_paid,
        billing_reason: invoice.billing_reason,
        subscription_id: invoiceSubscriptionId(invoice),
      },
    });
  }
  return { status: "processed", organizationId: org.id };
}
