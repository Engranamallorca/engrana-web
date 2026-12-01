"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isModuleKey, MODULE_KEYS } from "@/config/modules";
import { requireSuperadmin } from "@/lib/auth";
import { runAction, type ActionResult } from "@/lib/actions";
import { ActionError } from "@/lib/org-context";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/client";
import type { Json } from "@/lib/supabase/database.types";

/**
 * Acciones del panel de administración. Todas: comprueban superadmin en
 * servidor, piden confirmación en la UI y quedan en audit_log.
 */
async function adminContext() {
  const admin = await requireSuperadmin();
  return { admin, db: createAdminClient() };
}

async function audit(
  db: ReturnType<typeof createAdminClient>,
  actor: string,
  orgId: string,
  action: string,
  details: Record<string, unknown>,
) {
  await db.from("audit_log").insert({
    actor_user_id: actor,
    organization_id: orgId,
    action,
    details: details as NonNullable<Json>,
  });
}

function revalidateCustomer(orgId: string) {
  revalidatePath(`/[locale]/admin/customers/${orgId}`, "page");
  revalidatePath(`/[locale]/admin/customers`, "page");
  revalidatePath(`/[locale]/admin`, "page");
}

const moduleKeySchema = z.enum(MODULE_KEYS);

/** Activar un módulo manualmente (source = manual) o desactivarlo. */
export async function adminSetModuleManual(
  orgId: string,
  moduleKey: string,
  active: boolean,
  seats = 1,
): Promise<ActionResult> {
  return runAction(async () => {
    const { admin, db } = await adminContext();
    const key = moduleKeySchema.parse(moduleKey);
    const qty = z.number().int().min(1).max(1000).parse(seats);
    const { data: current } = await db
      .from("organization_modules")
      .select("source, status, seats")
      .eq("organization_id", orgId)
      .eq("module_key", key)
      .maybeSingle();
    if (current?.source === "stripe" && current.status !== "canceled")
      throw new ActionError("admin.errors.stripeManaged");

    if (active) {
      const { error } = await db.from("organization_modules").upsert(
        {
          organization_id: orgId,
          module_key: key,
          seats: qty,
          status: "active",
          source: "manual",
          trial_ends_at: null,
          cancel_at_period_end: false,
          stripe_subscription_item_id: null,
          stripe_price_id: null,
          unit_amount_cents: null,
        },
        { onConflict: "organization_id,module_key" },
      );
      if (error) throw new Error(error.message);
    } else {
      const { error } = await db
        .from("organization_modules")
        .update({ status: "canceled" })
        .eq("organization_id", orgId)
        .eq("module_key", key);
      if (error) throw new Error(error.message);
    }
    await audit(
      db,
      admin.id,
      orgId,
      active ? "admin.module_activated" : "admin.module_deactivated",
      { module_key: key, seats: qty },
    );
    revalidateCustomer(orgId);
  });
}

/** Dar prueba gratuita de N días (manual). */
export async function adminGrantTrial(
  orgId: string,
  moduleKey: string,
  days: number,
  seats: number,
): Promise<ActionResult> {
  return runAction(async () => {
    const { admin, db } = await adminContext();
    const key = moduleKeySchema.parse(moduleKey);
    const n = z.number().int().min(1).max(365).parse(days);
    const qty = z.number().int().min(1).max(1000).parse(seats);
    const { data: current } = await db
      .from("organization_modules")
      .select("source, status")
      .eq("organization_id", orgId)
      .eq("module_key", key)
      .maybeSingle();
    if (current?.source === "stripe" && current.status !== "canceled")
      throw new ActionError("admin.errors.stripeManaged");
    const trialEnds = new Date(Date.now() + n * 86400_000).toISOString();
    const { error } = await db.from("organization_modules").upsert(
      {
        organization_id: orgId,
        module_key: key,
        seats: qty,
        status: "trialing",
        source: "manual",
        trial_ends_at: trialEnds,
        cancel_at_period_end: false,
        stripe_subscription_item_id: null,
        stripe_price_id: null,
        unit_amount_cents: null,
      },
      { onConflict: "organization_id,module_key" },
    );
    if (error) throw new Error(error.message);
    await audit(db, admin.id, orgId, "admin.trial_granted", {
      module_key: key,
      days: n,
      seats: qty,
      trial_ends_at: trialEnds,
    });
    revalidateCustomer(orgId);
  });
}

/** Cambiar asientos: en Stripe (con prorrateo) si el módulo se cobra; si no, en la BD. */
export async function adminChangeSeats(
  orgId: string,
  moduleKey: string,
  seats: number,
): Promise<ActionResult> {
  return runAction(async () => {
    const { admin, db } = await adminContext();
    if (!isModuleKey(moduleKey)) throw new ActionError("errors.validation");
    const qty = z.number().int().min(1).max(1000).parse(seats);
    const { data: row } = await db
      .from("organization_modules")
      .select("source, seats, stripe_subscription_item_id")
      .eq("organization_id", orgId)
      .eq("module_key", moduleKey)
      .single();
    if (!row) throw new ActionError("errors.validation");
    if (row.source === "stripe" && row.stripe_subscription_item_id) {
      await getStripe().subscriptionItems.update(row.stripe_subscription_item_id, {
        quantity: qty,
        proration_behavior: "create_prorations",
      });
      // El webhook customer.subscription.updated actualizará la BD; lo adelantamos para la UI.
    }
    await db
      .from("organization_modules")
      .update({ seats: qty })
      .eq("organization_id", orgId)
      .eq("module_key", moduleKey);
    await audit(db, admin.id, orgId, "admin.seats_changed", {
      module_key: moduleKey,
      from: row.seats,
      to: qty,
      via: row.source,
    });
    revalidateCustomer(orgId);
  });
}

/** Aplicar un cupón de Stripe a la suscripción. */
export async function adminApplyCoupon(orgId: string, couponId: string): Promise<ActionResult> {
  return runAction(async () => {
    const { admin, db } = await adminContext();
    const coupon = z.string().trim().min(1).max(100).parse(couponId);
    const { data: org } = await db
      .from("organizations")
      .select("stripe_subscription_id")
      .eq("id", orgId)
      .single();
    if (!org?.stripe_subscription_id) throw new ActionError("admin.errors.noSubscription");
    try {
      await getStripe().subscriptions.update(org.stripe_subscription_id, {
        discounts: [{ coupon }],
      });
    } catch (err) {
      if ((err as { code?: string }).code === "resource_missing")
        throw new ActionError("admin.errors.couponNotFound");
      throw err;
    }
    await audit(db, admin.id, orgId, "admin.coupon_applied", { coupon });
    revalidateCustomer(orgId);
  });
}

/** Bloquear o desbloquear manualmente (datos conservados). */
export async function adminSetLocked(orgId: string, locked: boolean): Promise<ActionResult> {
  return runAction(async () => {
    const { admin, db } = await adminContext();
    const { data: org } = await db
      .from("organizations")
      .select("status, name")
      .eq("id", orgId)
      .single();
    if (!org) throw new ActionError("errors.validation");
    const { error } = await db
      .from("organizations")
      .update(locked ? { status: "locked" } : { status: "active", grace_until: null })
      .eq("id", orgId);
    if (error) throw new Error(error.message);
    if (!locked) {
      await db
        .from("organization_modules")
        .update({ status: "active" })
        .eq("organization_id", orgId)
        .in("status", ["locked", "past_due"]);
    }
    await audit(db, admin.id, orgId, locked ? "admin.locked" : "admin.unlocked", {
      previous_status: org.status,
    });
    revalidateCustomer(orgId);
  });
}

export async function adminMarkNotificationsRead(ids: string[] | "all"): Promise<ActionResult> {
  return runAction(async () => {
    const { db } = await adminContext();
    const q = db
      .from("admin_notifications")
      .update({ read_at: new Date().toISOString() })
      .is("read_at", null);
    const { error } =
      ids === "all" ? await q : await q.in("id", z.array(z.uuid()).max(500).parse(ids));
    if (error) throw new Error(error.message);
    revalidatePath("/[locale]/admin", "layout");
  });
}
