/**
 * Crea o actualiza en Stripe los productos y precios de Engrana:
 *  - Un producto por módulo con un precio mensual por asiento (EUR).
 *  - Una cuota de alta única opcional.
 * Idempotente: busca por lookup_key; si el importe cambia, crea un precio
 * nuevo y le transfiere el lookup_key (los precios de Stripe no se editan).
 *
 * Uso: STRIPE_SECRET_KEY=sk_test_... pnpm stripe:setup
 */
import { config } from "dotenv";
import Stripe from "stripe";

config({ path: ".env.local" });
config();
import { CURRENCY, MODULE_PRICING, SETUP_FEE } from "../config/pricing";

const MODULE_NAMES: Record<string, string> = {
  captacion_reactivacion: "Engrana · Captación y reactivación",
  pipeline: "Engrana · Pipeline",
  correos_ia: "Engrana · Correos con IA",
  informes: "Engrana · Informes",
};

async function main() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Falta STRIPE_SECRET_KEY (ponla en .env.local o en el entorno).");
  if (key.startsWith("sk_live_") && process.env.CONFIRM_LIVE !== "yes") {
    throw new Error(
      "Clave LIVE detectada. Repite con CONFIRM_LIVE=yes si de verdad quieres tocar producción.",
    );
  }
  const stripe = new Stripe(key);

  async function ensureProduct(id: string, name: string, metadata: Record<string, string>) {
    try {
      const p = await stripe.products.retrieve(id);
      if (p.name !== name || !p.active)
        await stripe.products.update(id, { name, active: true, metadata });
      return id;
    } catch {
      await stripe.products.create({
        id,
        name,
        metadata,
        tax_code: "txcd_10103001" /* SaaS B2B */,
      });
      return id;
    }
  }

  async function ensurePrice(opts: {
    product: string;
    lookupKey: string;
    amount: number;
    recurring: boolean;
    metadata: Record<string, string>;
  }) {
    const { data } = await stripe.prices.list({ lookup_keys: [opts.lookupKey], limit: 1 });
    const current = data[0];
    if (current && current.unit_amount === opts.amount && current.active) {
      console.log(`  = ${opts.lookupKey}: ${opts.amount / 100} ${CURRENCY} (sin cambios)`);
      return;
    }
    await stripe.prices.create({
      product: opts.product,
      currency: CURRENCY,
      unit_amount: opts.amount,
      tax_behavior: "exclusive",
      lookup_key: opts.lookupKey,
      transfer_lookup_key: true,
      metadata: opts.metadata,
      ...(opts.recurring ? { recurring: { interval: "month", usage_type: "licensed" } } : {}),
    });
    if (current) await stripe.prices.update(current.id, { active: false });
    console.log(
      `  + ${opts.lookupKey}: ${opts.amount / 100} ${CURRENCY}${opts.recurring ? "/asiento/mes" : ""}`,
    );
  }

  console.log("Módulos:");
  for (const [moduleKey, pricing] of Object.entries(MODULE_PRICING)) {
    if (!pricing) continue;
    const product = await ensureProduct(
      `engrana_${moduleKey}`,
      MODULE_NAMES[moduleKey] ?? moduleKey,
      { module_key: moduleKey },
    );
    await ensurePrice({
      product,
      lookupKey: pricing.lookupKey,
      amount: pricing.monthlyPerSeatCents,
      recurring: true,
      metadata: { module_key: moduleKey },
    });
  }

  if (SETUP_FEE && SETUP_FEE.amountCents > 0) {
    console.log("Cuota de alta:");
    const product = await ensureProduct("engrana_setup_fee", "Engrana · Cuota de alta", {
      kind: "setup_fee",
    });
    await ensurePrice({
      product,
      lookupKey: SETUP_FEE.lookupKey,
      amount: SETUP_FEE.amountCents,
      recurring: false,
      metadata: { kind: "setup_fee" },
    });
  } else {
    console.log("Cuota de alta: desactivada (config/pricing.ts).");
  }
  console.log("Listo.");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
