/**
 * Sincroniza una suscripción de Stripe con organization_modules.
 * Pura respecto a Stripe: recibe el objeto Subscription ya obtenido.
 */
import type Stripe from "stripe";
import { isModuleKey, type ModuleKey } from "@/config/modules";
import { MODULE_PRICING } from "@/config/pricing";
import type { ModuleStatus } from "@/lib/entitlements-core";
import { isModuleRowEnabled } from "@/lib/entitlements-core";
import type { BillingRepo, OrgModuleRecord, OrgRecord } from "./types";

export function idOf(v: string | { id: string } | null | undefined): string | null {
  if (!v) return null;
  return typeof v === "string" ? v : v.id;
}

export function toIso(unix: number | null | undefined): string | null {
  return typeof unix === "number" ? new Date(unix * 1000).toISOString() : null;
}

/** Estado de módulo a partir del estado de la suscripción. null = no dar acceso aún. */
export function moduleStatusFromSubscription(
  status: Stripe.Subscription.Status,
): ModuleStatus | null {
  switch (status) {
    case "active":
      return "active";
    case "trialing":
      return "trialing";
    case "past_due":
    case "unpaid":
      return "past_due";
    case "paused":
      return "locked";
    case "canceled":
    case "incomplete_expired":
      return "canceled";
    case "incomplete":
      return null;
    default:
      return null;
  }
}

/** Módulo de una línea de suscripción: metadata del precio o lookup_key. */
export function moduleKeyFromPrice(price: Stripe.Price): ModuleKey | null {
  const fromMeta = price.metadata?.module_key;
  if (isModuleKey(fromMeta)) return fromMeta;
  const entry = Object.entries(MODULE_PRICING).find(([, p]) => p?.lookupKey === price.lookup_key);
  return entry && isModuleKey(entry[0]) ? entry[0] : null;
}

export interface SubscriptionModuleLine {
  key: ModuleKey;
  seats: number;
  itemId: string;
  priceId: string;
  unitAmountCents: number | null;
  currentPeriodEnd: string | null;
}

export function subscriptionModuleLines(sub: Stripe.Subscription): SubscriptionModuleLine[] {
  const lines: SubscriptionModuleLine[] = [];
  for (const item of sub.items.data) {
    const key = moduleKeyFromPrice(item.price);
    if (!key) continue;
    lines.push({
      key,
      seats: item.quantity ?? 1,
      itemId: item.id,
      priceId: item.price.id,
      unitAmountCents: item.price.unit_amount ?? null,
      currentPeriodEnd: toIso(item.current_period_end),
    });
  }
  return lines;
}

/** Importe mensual recurrente (sin impuestos) de las líneas de módulo, en céntimos. */
export function monthlyAmountCents(lines: SubscriptionModuleLine[]): number {
  return lines.reduce((sum, l) => sum + (l.unitAmountCents ?? 0) * l.seats, 0);
}

export function subscriptionOrgId(sub: Stripe.Subscription): string | null {
  return sub.metadata?.organization_id || null;
}

export interface SyncResult {
  lines: SubscriptionModuleLine[];
  /** Módulos que no estaban habilitados y ahora sí. */
  addedKeys: ModuleKey[];
  /** Módulos de Stripe que desaparecen de la suscripción. */
  removedKeys: ModuleKey[];
  seatChanges: Array<{ key: ModuleKey; from: number; to: number }>;
  monthlyAmountCents: number;
  currency: string;
}

export async function syncSubscription(
  repo: BillingRepo,
  org: OrgRecord,
  sub: Stripe.Subscription,
  now: Date,
): Promise<SyncResult> {
  const status = moduleStatusFromSubscription(sub.status);
  const lines = subscriptionModuleLines(sub);
  const before = await repo.listOrgModules(org.id);
  const beforeByKey = new Map(before.map((m) => [m.module_key, m]));
  const cancelAtPeriodEnd = Boolean(sub.cancel_at_period_end || sub.cancel_at);

  const addedKeys: ModuleKey[] = [];
  const seatChanges: SyncResult["seatChanges"] = [];

  if (status !== null) {
    for (const line of lines) {
      const prev = beforeByKey.get(line.key);
      // Durante un impago no "rebajamos" módulos bloqueados por el cron.
      const effectiveStatus: ModuleStatus =
        prev?.status === "locked" && status === "past_due" ? "locked" : status;
      const row: OrgModuleRecord = {
        organization_id: org.id,
        module_key: line.key,
        seats: line.seats,
        status: effectiveStatus,
        source: "stripe",
        trial_ends_at: toIso(sub.trial_end),
        current_period_end: line.currentPeriodEnd,
        cancel_at_period_end: cancelAtPeriodEnd,
        stripe_subscription_item_id: line.itemId,
        stripe_price_id: line.priceId,
        unit_amount_cents: line.unitAmountCents,
      };
      const wasEnabled = prev ? isModuleRowEnabled(prev, org, now) : false;
      const isEnabled = isModuleRowEnabled(row, org, now);
      if (!wasEnabled && isEnabled) addedKeys.push(line.key);
      if (prev && prev.seats !== line.seats) {
        seatChanges.push({ key: line.key, from: prev.seats, to: line.seats });
      }
      await repo.upsertOrgModule(row);
    }
  }

  // Líneas de Stripe que ya no están en la suscripción → canceladas.
  const currentKeys = new Set(status === null ? [] : lines.map((l) => l.key));
  const removedKeys: ModuleKey[] = [];
  for (const prev of before) {
    if (
      prev.source === "stripe" &&
      prev.status !== "canceled" &&
      !currentKeys.has(prev.module_key) &&
      // solo las de esta suscripción (o sin item registrado)
      (prev.stripe_subscription_item_id === null ||
        !lines.some((l) => l.itemId === prev.stripe_subscription_item_id))
    ) {
      if (status === null) continue; // suscripción incompleta: no tocar lo existente
      removedKeys.push(prev.module_key);
      await repo.upsertOrgModule({ ...prev, status: "canceled", cancel_at_period_end: false });
    }
  }

  return {
    lines,
    addedKeys,
    removedKeys,
    seatChanges,
    monthlyAmountCents: monthlyAmountCents(lines),
    currency: sub.currency ?? "eur",
  };
}
