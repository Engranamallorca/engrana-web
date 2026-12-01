"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getLocale } from "next-intl/server";
import { isModuleKey } from "@/config/modules";
import { MODULE_PRICING } from "@/config/pricing";
import { getUser } from "@/lib/auth";
import { runAction, type ActionResult } from "@/lib/actions";
import { ActionError, getOrgContext } from "@/lib/org-context";
import { createPortalUrl, startModulePurchase } from "@/lib/billing/checkout";

async function billingContext(slug: string) {
  const ctx = await getOrgContext(slug);
  if (ctx.supportMode) throw new ActionError("errors.readOnly");
  if (ctx.role !== "owner" && ctx.role !== "admin")
    throw new ActionError("errors.billingForbidden");
  const user = await getUser();
  return { ctx, email: user?.email ?? null };
}

export async function startModuleCheckout(
  slug: string,
  moduleKey: string,
  seats: number,
): Promise<ActionResult<{ url: string | null }>> {
  return runAction(async () => {
    if (!isModuleKey(moduleKey) || !MODULE_PRICING[moduleKey])
      throw new ActionError("errors.moduleNotAvailable");
    const qty = z.number().int().min(1).max(500).parse(seats);
    const { ctx, email } = await billingContext(slug);
    if (ctx.entitlements.access === "locked") throw new ActionError("errors.payPendingFirst");
    let result;
    try {
      result = await startModulePurchase({
        org: ctx.org,
        moduleKey,
        seats: qty,
        email,
        locale: await getLocale(),
      });
    } catch (err) {
      const type = (err as { type?: string }).type;
      if (type === "StripeCardError") throw new ActionError("errors.paymentFailed");
      throw err;
    }
    if (result.kind === "added") {
      revalidatePath(`/[locale]/${slug}`, "layout");
      return { url: null };
    }
    return { url: result.url };
  });
}

export async function openCustomerPortal(slug: string): Promise<ActionResult<{ url: string }>> {
  return runAction(async () => {
    const { ctx, email } = await billingContext(slug);
    return { url: await createPortalUrl(ctx.org, email, await getLocale()) };
  });
}
