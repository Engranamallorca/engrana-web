/**
 * Flujo clave: registro → crear organización → compra (webhook de Stripe
 * firmado) → módulo activo → impago → banner → bloqueo → pago → reactivado.
 *
 * No necesita claves reales: firma los eventos con STRIPE_WEBHOOK_SECRET de
 * .env.local (cualquier valor; el servidor usa el mismo). Requiere
 * Supabase local (`pnpm db:start`) y la app en marcha (o la arranca Playwright).
 */
import { expect, test } from "@playwright/test";
import {
  fakeInvoice,
  fakeSubscription,
  postStripeEvent,
  signupAndCreateOrg,
  sql,
  uniqueSuffix,
} from "./helpers";

test("ciclo de cobro completo con bloqueo y reactivación", async ({ page, request }) => {
  const id = uniqueSuffix();
  const slug = await signupAndCreateOrg(page, {
    email: `e2e-${id}@engrana.test`,
    orgName: `E2E Cobros ${id}`,
  });
  const orgId = (
    await sql<{ id: string }>("select id from public.organizations where slug = $1", [slug])
  )[0]!.id;
  const customer = `cus_e2e_${id}`;

  // Sin contratar: Pipeline lleva a "Activar módulo".
  await page.goto(`/es/${slug}/pipeline`);
  await expect(page).toHaveURL(new RegExp(`/${slug}/activate/pipeline`));
  await expect(page.getByText("Módulo no contratado")).toBeVisible();

  // Compra: Stripe avisa de la suscripción creada.
  const created = await postStripeEvent(
    request,
    "customer.subscription.created",
    fakeSubscription(orgId, customer),
  );
  expect(created.status).toBe("processed");
  await page.goto(`/es/${slug}/pipeline`);
  await expect(page).toHaveURL(new RegExp(`/${slug}/pipeline$`));
  await expect(page.getByRole("heading", { name: "Pipeline" })).toBeVisible();
  const [sale] = await sql<{ type: string }>(
    "select type from public.admin_notifications where organization_id = $1",
    [orgId],
  );
  expect(sale?.type).toBe("new_sale");

  // Impago → banner de gracia, la app sigue usable.
  await postStripeEvent(request, "invoice.payment_failed", fakeInvoice(customer, { paid: false }));
  await page.reload();
  await expect(page.getByRole("alert").filter({ hasText: "Pago pendiente" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pipeline" })).toBeVisible();

  // Vence la gracia y pasa la tarea diaria → bloqueo: solo facturación.
  await sql(
    "update public.organizations set grace_until = now() - interval '1 minute' where id = $1",
    [orgId],
  );
  await sql("select public.billing_daily_maintenance()");
  await page.goto(`/es/${slug}/companies`);
  await expect(page).toHaveURL(new RegExp(`/${slug}/billing`));
  await expect(page.getByText("Cuenta bloqueada por impago")).toBeVisible();

  // Pago → reactivada automáticamente.
  await postStripeEvent(request, "invoice.paid", fakeInvoice(customer, { paid: true }));
  await page.goto(`/es/${slug}/pipeline`);
  await expect(page).toHaveURL(new RegExp(`/${slug}/pipeline$`));
  await expect(page.getByText("Pago pendiente")).toHaveCount(0);
  const [org] = await sql<{ status: string; grace_until: string | null }>(
    "select status, grace_until from public.organizations where id = $1",
    [orgId],
  );
  expect(org).toEqual({ status: "active", grace_until: null });
  const types = (
    await sql<{ type: string }>(
      "select type from public.admin_notifications where organization_id = $1 order by created_at",
      [orgId],
    )
  ).map((r) => r.type);
  expect(types).toEqual(["new_sale", "payment_failed", "locked", "reactivated"]);
});

test("el webhook rechaza firmas no válidas", async ({ request }) => {
  const res = await request.post("/api/stripe/webhook", {
    data: JSON.stringify({ id: "evt_x", type: "invoice.paid" }),
    headers: { "stripe-signature": "t=1,v1=falsa", "content-type": "application/json" },
  });
  expect(res.status()).toBe(400);
});
