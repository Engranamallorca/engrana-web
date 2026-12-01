/**
 * Métricas del panel de administración (puras, testeables).
 * MRR = suma de (precio por asiento × asientos) de las líneas de Stripe
 * que siguen generando ingresos (active o past_due) en organizaciones no
 * canceladas. Las altas manuales y las pruebas no cuentan.
 */
import { MODULE_KEYS, type ModuleKey } from "@/config/modules";
import {
  accessLevel,
  isModuleRowEnabled,
  type OrgBillingState,
  type OrgModuleRow,
} from "@/lib/entitlements-core";

export interface MetricsOrg extends OrgBillingState {
  id: string;
  created_at: string;
}

export interface MetricsModule extends OrgModuleRow {
  organization_id: string;
  unit_amount_cents: number | null;
}

export interface MetricsEvent {
  type: string;
  organization_id: string | null;
  created_at: string;
}

export interface AdminMetrics {
  mrrCents: number;
  activeCustomers: number;
  inGrace: number;
  locked: number;
  canceled: number;
  newThisMonth: number;
  churnedThisMonth: number;
  revenueByModule: Record<ModuleKey, number>;
  seatsByModule: Record<ModuleKey, number>;
}

export function isRevenueRow(m: MetricsModule, org: MetricsOrg | undefined): boolean {
  if (!org || org.status === "canceled") return false;
  return (
    m.source === "stripe" &&
    (m.status === "active" || m.status === "past_due" || m.status === "locked") &&
    (m.unit_amount_cents ?? 0) > 0
  );
}

export function monthlyFeeCents(
  orgId: string,
  modules: MetricsModule[],
  org: MetricsOrg | undefined,
): number {
  return modules
    .filter((m) => m.organization_id === orgId && isRevenueRow(m, org))
    .reduce((s, m) => s + (m.unit_amount_cents ?? 0) * m.seats, 0);
}

export function computeAdminMetrics(input: {
  orgs: MetricsOrg[];
  modules: MetricsModule[];
  events: MetricsEvent[];
  now?: Date;
}): AdminMetrics {
  const now = input.now ?? new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const byId = new Map(input.orgs.map((o) => [o.id, o]));

  const revenueByModule = Object.fromEntries(MODULE_KEYS.map((k) => [k, 0])) as Record<
    ModuleKey,
    number
  >;
  const seatsByModule = Object.fromEntries(MODULE_KEYS.map((k) => [k, 0])) as Record<
    ModuleKey,
    number
  >;
  let mrr = 0;
  for (const m of input.modules) {
    const org = byId.get(m.organization_id);
    if (!isRevenueRow(m, org)) continue;
    const amount = (m.unit_amount_cents ?? 0) * m.seats;
    mrr += amount;
    const key = m.module_key as ModuleKey;
    if (key in revenueByModule) {
      revenueByModule[key] += amount;
      seatsByModule[key] += m.seats;
    }
  }

  let active = 0;
  let grace = 0;
  let locked = 0;
  let canceled = 0;
  for (const org of input.orgs) {
    const level = accessLevel(org, now);
    if (level === "grace") grace++;
    else if (level === "locked") locked++;
    else if (level === "canceled") canceled++;
    else if (
      input.modules.some((m) => m.organization_id === org.id && isModuleRowEnabled(m, org, now))
    )
      active++;
  }

  const thisMonth = (e: MetricsEvent) => new Date(e.created_at) >= monthStart;
  const newOrgs = new Set(
    input.events.filter((e) => e.type === "new_sale" && thisMonth(e)).map((e) => e.organization_id),
  );
  const churned = new Set(
    input.events
      .filter((e) => e.type === "canceled" && thisMonth(e))
      .map((e) => e.organization_id)
      .filter((id) => id && byId.get(id)?.status === "canceled"),
  );

  return {
    mrrCents: mrr,
    activeCustomers: active,
    inGrace: grace,
    locked,
    canceled,
    newThisMonth: newOrgs.size,
    churnedThisMonth: churned.size,
    revenueByModule,
    seatsByModule,
  };
}
