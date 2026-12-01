import "server-only";
import type { AdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/database.types";
import type { BillingRepo, OrgModuleRecord, OrgPatch, OrgRecord } from "./types";

const ORG_COLUMNS =
  "id, name, status, grace_until, canceled_at, stripe_customer_id, stripe_subscription_id" as const;

const MODULE_COLUMNS =
  "organization_id, module_key, seats, status, source, trial_ends_at, current_period_end, cancel_at_period_end, stripe_subscription_item_id, stripe_price_id, unit_amount_cents" as const;

function check<T>(
  res: { data: T; error: { message: string; code?: string } | null },
  what: string,
): T {
  if (res.error) throw new Error(`${what}: ${res.error.message}`);
  return res.data;
}

/** Implementación de BillingRepo con el cliente service_role. */
export function createSupabaseBillingRepo(db: AdminClient): BillingRepo {
  return {
    async claimEvent(eventId, type) {
      const res = await db.from("stripe_events").insert({ event_id: eventId, type });
      if (res.error) {
        if (res.error.code === "23505") return false; // ya procesado
        throw new Error(`claimEvent: ${res.error.message}`);
      }
      return true;
    },
    async releaseEvent(eventId) {
      await db.from("stripe_events").delete().eq("event_id", eventId);
    },
    async findOrgById(id) {
      const data = check(
        await db.from("organizations").select(ORG_COLUMNS).eq("id", id).maybeSingle(),
        "findOrgById",
      );
      return (data as OrgRecord | null) ?? null;
    },
    async findOrgByCustomerId(customerId) {
      const data = check(
        await db
          .from("organizations")
          .select(ORG_COLUMNS)
          .eq("stripe_customer_id", customerId)
          .maybeSingle(),
        "findOrgByCustomerId",
      );
      return (data as OrgRecord | null) ?? null;
    },
    async updateOrg(id, patch: OrgPatch) {
      check(await db.from("organizations").update(patch).eq("id", id), "updateOrg");
    },
    async listOrgModules(orgId) {
      const data = check(
        await db.from("organization_modules").select(MODULE_COLUMNS).eq("organization_id", orgId),
        "listOrgModules",
      );
      return (data ?? []) as OrgModuleRecord[];
    },
    async upsertOrgModule(row) {
      check(
        await db
          .from("organization_modules")
          .upsert(row, { onConflict: "organization_id,module_key" }),
        "upsertOrgModule",
      );
    },
    async insertNotification(n) {
      const data = check(
        await db
          .from("admin_notifications")
          .insert({
            type: n.type,
            organization_id: n.organization_id,
            payload: n.payload as NonNullable<Json>,
          })
          .select("id")
          .single(),
        "insertNotification",
      );
      return data!.id;
    },
    async insertAudit(a) {
      check(
        await db.from("audit_log").insert({ ...a, details: a.details as NonNullable<Json> }),
        "insertAudit",
      );
    },
  };
}
