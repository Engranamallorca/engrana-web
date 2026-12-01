import { config } from "dotenv";
import pg from "pg";
import Stripe from "stripe";
import { expect, type APIRequestContext, type Page } from "@playwright/test";

config({ path: ".env.local" });

export const DB_URL =
  process.env.DATABASE_URL_TEST ?? "postgresql://postgres:postgres@127.0.0.1:54322/postgres";

export async function sql<T = Record<string, unknown>>(
  query: string,
  params: unknown[] = [],
): Promise<T[]> {
  const client = new pg.Client({ connectionString: DB_URL });
  await client.connect();
  try {
    return (await client.query(query, params)).rows as T[];
  } finally {
    await client.end();
  }
}

export function uniqueSuffix() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Registro + creación de organización. Devuelve el slug. */
export async function signupAndCreateOrg(page: Page, opts: { email: string; orgName: string }) {
  await page.goto("/es/signup");
  await page.fill("#full_name", "Prueba E2E");
  await page.fill("#email", opts.email);
  await page.fill("#password", "contrasena-e2e-segura");
  await page.check("input[name=terms]");
  await page.click("form button[type=submit]");
  await page.waitForURL(/\/onboarding/);
  await page.fill("#name", opts.orgName);
  await page.click("form button[type=submit]");
  await page.waitForURL((url) => !url.pathname.includes("onboarding"));
  const slug = new URL(page.url()).pathname.split("/")[2]!;
  expect(slug).toBeTruthy();
  return slug;
}

/** Envía un evento de Stripe firmado con STRIPE_WEBHOOK_SECRET a /api/stripe/webhook. */
export async function postStripeEvent(request: APIRequestContext, type: string, object: unknown) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET no configurado en .env.local");
  const payload = JSON.stringify({
    id: `evt_e2e_${uniqueSuffix()}`,
    object: "event",
    api_version: "2026-11-18.endive",
    created: Math.floor(Date.now() / 1000),
    type,
    data: { object },
  });
  const header = Stripe.webhooks.generateTestHeaderString({ payload, secret });
  const res = await request.post("/api/stripe/webhook", {
    data: payload,
    headers: { "stripe-signature": header, "content-type": "application/json" },
  });
  expect(res.status(), await res.text()).toBe(200);
  return res.json();
}

export function fakeSubscription(orgId: string, customer: string, status = "active") {
  const periodEnd = Math.floor(Date.now() / 1000) + 30 * 86400;
  return {
    id: `sub_e2e_${orgId.slice(0, 8)}`,
    object: "subscription",
    customer,
    status,
    currency: "eur",
    cancel_at_period_end: false,
    cancel_at: null,
    trial_end: null,
    metadata: { organization_id: orgId },
    items: {
      object: "list",
      data: [
        {
          id: `si_e2e_${orgId.slice(0, 8)}`,
          object: "subscription_item",
          quantity: 3,
          current_period_end: periodEnd,
          price: {
            id: "price_e2e_pipeline",
            object: "price",
            unit_amount: 3900,
            lookup_key: null,
            metadata: { module_key: "pipeline" },
          },
        },
      ],
    },
  };
}

export function fakeInvoice(customer: string, opts: { paid: boolean }) {
  return {
    id: `in_e2e_${uniqueSuffix()}`,
    object: "invoice",
    customer,
    amount_due: 11700,
    amount_paid: opts.paid ? 11700 : 0,
    currency: "eur",
    attempt_count: 1,
    billing_reason: "subscription_cycle",
    status: opts.paid ? "paid" : "open",
    metadata: {},
    parent: {
      type: "subscription_details",
      quote_details: null,
      subscription_details: { subscription: null, metadata: {} },
    },
  };
}
