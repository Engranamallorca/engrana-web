import type Stripe from "stripe";
import type {
  BillingDeps,
  BillingRepo,
  NotificationPayload,
  NotificationType,
  OrgModuleRecord,
  OrgRecord,
} from "@/lib/billing/types";

export class FakeRepo implements BillingRepo {
  events = new Map<string, string>();
  orgs = new Map<string, OrgRecord>();
  modules: OrgModuleRecord[] = [];
  notifications: Array<{
    id: string;
    type: NotificationType;
    organization_id: string | null;
    payload: NotificationPayload;
  }> = [];
  audit: Array<{
    action: string;
    organization_id: string | null;
    details: Record<string, unknown>;
  }> = [];

  async claimEvent(eventId: string, type: string) {
    if (this.events.has(eventId)) return false;
    this.events.set(eventId, type);
    return true;
  }
  async releaseEvent(eventId: string) {
    this.events.delete(eventId);
  }
  async findOrgById(id: string) {
    return this.orgs.get(id) ?? null;
  }
  async findOrgByCustomerId(customerId: string) {
    return [...this.orgs.values()].find((o) => o.stripe_customer_id === customerId) ?? null;
  }
  async updateOrg(id: string, patch: Partial<OrgRecord>) {
    const org = this.orgs.get(id);
    if (!org) throw new Error("org not found");
    this.orgs.set(id, { ...org, ...patch });
  }
  async listOrgModules(orgId: string) {
    return this.modules.filter((m) => m.organization_id === orgId).map((m) => ({ ...m }));
  }
  async upsertOrgModule(row: OrgModuleRecord) {
    const i = this.modules.findIndex(
      (m) => m.organization_id === row.organization_id && m.module_key === row.module_key,
    );
    if (i >= 0) this.modules[i] = { ...row };
    else this.modules.push({ ...row });
  }
  async insertNotification(n: {
    type: NotificationType;
    organization_id: string | null;
    payload: NotificationPayload;
  }) {
    const id = `n${this.notifications.length + 1}`;
    this.notifications.push({ id, ...n });
    return id;
  }
  async insertAudit(a: {
    actor_user_id: string | null;
    organization_id: string | null;
    action: string;
    details: Record<string, unknown>;
  }) {
    this.audit.push(a);
  }
  module(orgId: string, key: string) {
    return this.modules.find((m) => m.organization_id === orgId && m.module_key === key);
  }
}

export function makeDeps(
  repo: FakeRepo,
  subs: Record<string, Stripe.Subscription> = {},
  now = new Date("2026-12-01T12:00:00Z"),
) {
  const dispatched: string[] = [];
  const deps: BillingDeps = {
    repo,
    stripe: {
      async retrieveSubscription(id: string) {
        const s = subs[id];
        if (!s) throw new Error(`subscription ${id} not found`);
        return s;
      },
    },
    notifier: {
      async dispatch(id: string) {
        dispatched.push(id);
      },
    },
    now: () => now,
    graceDays: 7,
  };
  return { deps, dispatched };
}

const PERIOD_END = Math.floor(new Date("2027-01-01T00:00:00Z").getTime() / 1000);

export function subscription(opts: {
  id?: string;
  customer?: string;
  orgId?: string;
  status?: Stripe.Subscription.Status;
  items: Array<{ id: string; moduleKey: string; quantity: number; unitAmount?: number }>;
  cancelAtPeriodEnd?: boolean;
}): Stripe.Subscription {
  return {
    id: opts.id ?? "sub_1",
    object: "subscription",
    customer: opts.customer ?? "cus_1",
    status: opts.status ?? "active",
    currency: "eur",
    cancel_at_period_end: opts.cancelAtPeriodEnd ?? false,
    cancel_at: null,
    trial_end: null,
    metadata: opts.orgId ? { organization_id: opts.orgId } : {},
    items: {
      object: "list",
      has_more: false,
      url: "",
      data: opts.items.map((it) => ({
        id: it.id,
        object: "subscription_item",
        quantity: it.quantity,
        current_period_end: PERIOD_END,
        price: {
          id: `price_${it.moduleKey}`,
          object: "price",
          unit_amount: it.unitAmount ?? 4900,
          lookup_key: null,
          metadata: { module_key: it.moduleKey },
        },
      })),
    },
  } as unknown as Stripe.Subscription;
}

export function event<T>(
  type: string,
  object: T,
  id = `evt_${Math.random().toString(36).slice(2)}`,
): Stripe.Event {
  return { id, object: "event", type, data: { object } } as unknown as Stripe.Event;
}

export function invoice(opts: {
  customer?: string;
  amountDue?: number;
  amountPaid?: number;
  id?: string;
}): Stripe.Invoice {
  return {
    id: opts.id ?? "in_1",
    object: "invoice",
    customer: opts.customer ?? "cus_1",
    amount_due: opts.amountDue ?? 14700,
    amount_paid: opts.amountPaid ?? 0,
    currency: "eur",
    attempt_count: 1,
    billing_reason: "subscription_cycle",
    metadata: {},
    parent: {
      type: "subscription_details",
      quote_details: null,
      subscription_details: { subscription: "sub_1", metadata: {} },
    },
  } as unknown as Stripe.Invoice;
}

export function baseOrg(partial: Partial<OrgRecord> = {}): OrgRecord {
  return {
    id: "org_1",
    name: "Distribuciones Mallorca SL",
    status: "active",
    grace_until: null,
    canceled_at: null,
    stripe_customer_id: "cus_1",
    stripe_subscription_id: null,
    ...partial,
  };
}
