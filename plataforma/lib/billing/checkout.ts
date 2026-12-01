import "server-only";
import type Stripe from "stripe";
import type { ModuleKey } from "@/config/modules";
import { MODULE_PRICING, SETUP_FEE, setupFeeEnabled } from "@/config/pricing";
import { env } from "@/lib/env";
import { getStripe } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";

const priceCache = new Map<string, string>();

/** Busca el precio de Stripe por lookup_key (creado por scripts/stripe-setup.ts). */
export async function priceIdForLookupKey(lookupKey: string): Promise<string> {
  const cached = priceCache.get(lookupKey);
  if (cached) return cached;
  const { data } = await getStripe().prices.list({
    lookup_keys: [lookupKey],
    active: true,
    limit: 1,
  });
  const price = data[0];
  if (!price)
    throw new Error(`Precio ${lookupKey} no encontrado en Stripe. Ejecuta "pnpm stripe:setup".`);
  priceCache.set(lookupKey, price.id);
  return price.id;
}

interface OrgForBilling {
  id: string;
  name: string;
  slug: string;
  country: string;
  vat_id: string | null;
  locale: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
}

/** Cliente de Stripe de la organización (se crea la primera vez). */
export async function ensureStripeCustomer(
  org: OrgForBilling,
  email: string | null,
): Promise<string> {
  if (org.stripe_customer_id) return org.stripe_customer_id;
  const customer = await getStripe().customers.create(
    {
      name: org.name,
      email: email ?? undefined,
      preferred_locales: [org.locale],
      address: { country: org.country },
      metadata: { organization_id: org.id, organization_slug: org.slug },
    },
    { idempotencyKey: `customer-${org.id}` },
  );
  const db = createAdminClient();
  await db.from("organizations").update({ stripe_customer_id: customer.id }).eq("id", org.id);
  return customer.id;
}

export type StartPurchaseResult = { kind: "checkout"; url: string } | { kind: "added" };

/**
 * Contratar un módulo:
 *  - Sin suscripción activa → Stripe Checkout (Stripe Tax, VAT ID, factura automática).
 *  - Con suscripción → se añade una línea con prorrateo y cobro inmediato.
 */
export async function startModulePurchase(opts: {
  org: OrgForBilling;
  moduleKey: ModuleKey;
  seats: number;
  email: string | null;
  locale: string;
}): Promise<StartPurchaseResult> {
  const pricing = MODULE_PRICING[opts.moduleKey];
  if (!pricing) throw new Error("module_not_sellable");
  const stripe = getStripe();
  const priceId = await priceIdForLookupKey(pricing.lookupKey);
  const customerId = await ensureStripeCustomer(opts.org, opts.email);
  const base = env().APP_URL.replace(/\/$/, "");

  if (opts.org.stripe_subscription_id) {
    const sub = await stripe.subscriptions.retrieve(opts.org.stripe_subscription_id);
    if (sub.status === "active" || sub.status === "trialing" || sub.status === "past_due") {
      const existing = sub.items.data.find((i) => i.price.id === priceId);
      if (existing) {
        await stripe.subscriptionItems.update(existing.id, {
          quantity: Math.max(existing.quantity ?? 1, opts.seats),
          proration_behavior: "always_invoice",
          payment_behavior: "error_if_incomplete",
        });
      } else {
        await stripe.subscriptionItems.create({
          subscription: sub.id,
          price: priceId,
          quantity: opts.seats,
          proration_behavior: "always_invoice",
          payment_behavior: "error_if_incomplete",
        });
      }
      return { kind: "added" };
    }
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
    { price: priceId, quantity: opts.seats },
  ];
  if (setupFeeEnabled() && SETUP_FEE) {
    lineItems.push({ price: await priceIdForLookupKey(SETUP_FEE.lookupKey), quantity: 1 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    client_reference_id: opts.org.id,
    line_items: lineItems,
    automatic_tax: { enabled: true },
    tax_id_collection: { enabled: true },
    billing_address_collection: "required",
    customer_update: { name: "auto", address: "auto" },
    allow_promotion_codes: true,
    locale: opts.locale === "en" ? "en" : "es",
    subscription_data: {
      metadata: { organization_id: opts.org.id },
    },
    metadata: { organization_id: opts.org.id, module_key: opts.moduleKey },
    success_url: `${base}/${opts.locale}/${opts.org.slug}/billing?checkout=success`,
    cancel_url: `${base}/${opts.locale}/${opts.org.slug}/activate/${opts.moduleKey}?checkout=canceled`,
  });
  if (!session.url) throw new Error("checkout_without_url");
  return { kind: "checkout", url: session.url };
}

export async function createPortalUrl(
  org: OrgForBilling,
  email: string | null,
  locale: string,
): Promise<string> {
  const customerId = await ensureStripeCustomer(org, email);
  const base = env().APP_URL.replace(/\/$/, "");
  const portal = await getStripe().billingPortal.sessions.create({
    customer: customerId,
    return_url: `${base}/${locale}/${org.slug}/billing`,
    locale: locale === "en" ? "en" : "es",
    configuration: env().STRIPE_PORTAL_CONFIGURATION_ID || undefined,
  });
  return portal.url;
}
