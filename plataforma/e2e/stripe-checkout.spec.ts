/**
 * Compra real en Stripe (modo test) con tarjeta 4242. Se ejecuta solo con
 * E2E_STRIPE=1, claves sk_test_ en .env.local, precios creados
 * (`pnpm stripe:setup`) y `pnpm stripe:listen` reenviando webhooks.
 */
import { expect, test } from "@playwright/test";
import { signupAndCreateOrg, uniqueSuffix } from "./helpers";

test.skip(process.env.E2E_STRIPE !== "1", "Requiere E2E_STRIPE=1 y Stripe en modo test");

test("comprar un módulo en Stripe Checkout (test) y verlo activo", async ({ page }) => {
  const id = uniqueSuffix();
  const slug = await signupAndCreateOrg(page, {
    email: `e2e-stripe-${id}@engrana.test`,
    orgName: `E2E Stripe ${id}`,
  });

  await page.goto(`/es/${slug}/activate/pipeline`);
  await page.getByRole("button", { name: "Contratar y pagar" }).click();
  await page.waitForURL(/checkout\.stripe\.com/, { timeout: 60_000 });

  await page.fill("#email", `e2e-stripe-${id}@engrana.test`).catch(() => {});
  await page.fill("#cardNumber", "4242 4242 4242 4242");
  await page.fill("#cardExpiry", "12 / 34");
  await page.fill("#cardCvc", "123");
  await page.fill("#billingName", "Prueba E2E");
  await page.selectOption("#billingCountry", "ES").catch(() => {});
  await page.fill("#billingAddressLine1", "Carrer Major 1").catch(() => {});
  await page.fill("#billingPostalCode", "07001").catch(() => {});
  await page.fill("#billingLocality", "Palma").catch(() => {});
  await page.getByTestId("hosted-payment-submit-button").click();

  await page.waitForURL(new RegExp(`/${slug}/billing\\?checkout=success`), { timeout: 90_000 });
  // El webhook puede tardar unos segundos.
  await expect(async () => {
    await page.goto(`/es/${slug}/pipeline`);
    await expect(page).toHaveURL(new RegExp(`/${slug}/pipeline$`));
  }).toPass({ timeout: 60_000 });
});
