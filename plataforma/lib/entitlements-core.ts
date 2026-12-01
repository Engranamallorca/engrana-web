/**
 * Reglas de acceso puras (sin E/S). Deben coincidir con las funciones SQL
 * org_access_ok / module_row_enabled / seat_limit de las migraciones.
 */
import { MODULE_KEYS, type ModuleKey } from "@/config/modules";

export type OrgStatus = "active" | "past_due" | "locked" | "canceled";
export type ModuleStatus = "active" | "trialing" | "past_due" | "locked" | "canceled";
export type ModuleSource = "stripe" | "manual";

export interface OrgBillingState {
  status: OrgStatus;
  grace_until: string | null;
}

export interface OrgModuleRow {
  module_key: string;
  seats: number;
  status: ModuleStatus;
  source: ModuleSource;
  trial_ends_at: string | null;
  current_period_end: string | null;
  cancel_at_period_end?: boolean;
}

/** full: todo normal · grace: impago dentro de la gracia · locked: bloqueada · canceled: baja. */
export type AccessLevel = "full" | "grace" | "locked" | "canceled";

export interface ModuleEntitlement {
  key: ModuleKey;
  enabled: boolean;
  status: ModuleStatus | null;
  source: ModuleSource | null;
  seats: number;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

export interface Entitlements {
  access: AccessLevel;
  orgStatus: OrgStatus;
  /** Fecha límite de la gracia (solo si access = grace). */
  graceUntil: string | null;
  isLocked: boolean;
  inGrace: boolean;
  /** Puede usar la app (no solo facturación/ajustes de cuenta). */
  canUseApp: boolean;
  modules: Record<ModuleKey, ModuleEntitlement>;
  enabledModules: ModuleKey[];
  seats: { limit: number; used: number; available: number };
}

function isFuture(iso: string | null, now: Date): boolean {
  return iso !== null && new Date(iso).getTime() > now.getTime();
}

export function accessLevel(org: OrgBillingState, now: Date): AccessLevel {
  switch (org.status) {
    case "active":
      return "full";
    case "past_due":
      // Gracia vencida (aunque el cron aún no haya pasado) = bloqueada.
      return isFuture(org.grace_until, now) ? "grace" : "locked";
    case "locked":
      return "locked";
    case "canceled":
      return "canceled";
  }
}

export function orgAccessOk(org: OrgBillingState, now: Date): boolean {
  const level = accessLevel(org, now);
  return level === "full" || level === "grace";
}

export function isModuleRowEnabled(row: OrgModuleRow, org: OrgBillingState, now: Date): boolean {
  if (!orgAccessOk(org, now)) return false;
  switch (row.status) {
    case "active":
      return true;
    case "trialing":
      return row.trial_ends_at === null || isFuture(row.trial_ends_at, now);
    case "past_due":
      return true;
    case "locked":
    case "canceled":
      return false;
  }
}

/** Plazas: máximo de asientos entre módulos habilitados (mínimo 1, el propietario). */
export function seatLimit(rows: OrgModuleRow[], org: OrgBillingState, now: Date): number {
  const enabled = rows.filter((r) => isModuleRowEnabled(r, org, now));
  return Math.max(1, ...enabled.map((r) => r.seats));
}

export function computeEntitlements(input: {
  org: OrgBillingState;
  modules: OrgModuleRow[];
  seatsUsed: number;
  now?: Date;
}): Entitlements {
  const now = input.now ?? new Date();
  const access = accessLevel(input.org, now);

  const modules = Object.fromEntries(
    MODULE_KEYS.map((key) => {
      const row = input.modules.find((m) => m.module_key === key);
      const ent: ModuleEntitlement = {
        key,
        enabled: row ? isModuleRowEnabled(row, input.org, now) : false,
        status: row?.status ?? null,
        source: row?.source ?? null,
        seats: row?.seats ?? 0,
        trialEndsAt: row?.trial_ends_at ?? null,
        currentPeriodEnd: row?.current_period_end ?? null,
        cancelAtPeriodEnd: row?.cancel_at_period_end ?? false,
      };
      return [key, ent];
    }),
  ) as Record<ModuleKey, ModuleEntitlement>;

  const limit = seatLimit(input.modules, input.org, now);
  const used = input.seatsUsed;

  return {
    access,
    orgStatus: input.org.status,
    graceUntil: access === "grace" ? input.org.grace_until : null,
    isLocked: access === "locked" || access === "canceled",
    inGrace: access === "grace",
    canUseApp: access === "full" || access === "grace",
    modules,
    enabledModules: MODULE_KEYS.filter((k) => modules[k].enabled),
    seats: { limit, used, available: Math.max(0, limit - used) },
  };
}

/** Rutas permitidas a una organización bloqueada (relativas a /[locale]/[org]). */
export const LOCKED_ALLOWED_SEGMENTS = ["billing", "account"] as const;

export function isPathAllowedWhenLocked(subPath: string): boolean {
  const first = subPath.replace(/^\/+/, "").split("/")[0] ?? "";
  return (LOCKED_ALLOWED_SEGMENTS as readonly string[]).includes(first);
}
