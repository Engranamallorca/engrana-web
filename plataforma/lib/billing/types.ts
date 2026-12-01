import type Stripe from "stripe";
import type { ModuleKey } from "@/config/modules";
import type { ModuleSource, ModuleStatus, OrgStatus } from "@/lib/entitlements-core";

export type NotificationType =
  | "new_sale"
  | "module_added"
  | "payment_failed"
  | "locked"
  | "reactivated"
  | "canceled";

export interface OrgRecord {
  id: string;
  name: string;
  status: OrgStatus;
  grace_until: string | null;
  canceled_at: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
}

export interface OrgModuleRecord {
  organization_id: string;
  module_key: ModuleKey;
  seats: number;
  status: ModuleStatus;
  source: ModuleSource;
  trial_ends_at: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  stripe_subscription_item_id: string | null;
  stripe_price_id: string | null;
  unit_amount_cents: number | null;
}

export type OrgPatch = Partial<Omit<OrgRecord, "id" | "name">> & { scheduled_deletion_at?: string | null };

export interface NotificationPayload {
  organization_name: string;
  modules?: Array<{ key: ModuleKey; seats: number }>;
  seats_total?: number;
  monthly_amount_cents?: number;
  amount_cents?: number;
  currency?: string;
  grace_until?: string | null;
  [key: string]: unknown;
}

/** Acceso a datos de facturación (implementado con Supabase service_role). */
export interface BillingRepo {
  /** Registra el evento; false si ya estaba procesado (idempotencia). */
  claimEvent(eventId: string, type: string): Promise<boolean>;
  releaseEvent(eventId: string): Promise<void>;
  findOrgById(id: string): Promise<OrgRecord | null>;
  findOrgByCustomerId(customerId: string): Promise<OrgRecord | null>;
  updateOrg(id: string, patch: OrgPatch): Promise<void>;
  listOrgModules(orgId: string): Promise<OrgModuleRecord[]>;
  upsertOrgModule(row: OrgModuleRecord): Promise<void>;
  insertNotification(n: {
    type: NotificationType;
    organization_id: string | null;
    payload: NotificationPayload;
  }): Promise<string>;
  insertAudit(a: {
    actor_user_id: string | null;
    organization_id: string | null;
    action: string;
    details: Record<string, unknown>;
  }): Promise<void>;
}

export interface StripeGateway {
  retrieveSubscription(id: string): Promise<Stripe.Subscription>;
}

export interface Notifier {
  /** Envía email/push de un aviso ya guardado. Nunca debe lanzar. */
  dispatch(notificationId: string): Promise<void>;
}

export interface BillingDeps {
  repo: BillingRepo;
  stripe: StripeGateway;
  notifier: Notifier;
  now: () => Date;
  graceDays: number;
}
