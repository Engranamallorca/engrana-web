import { describe, expect, it } from "vitest";
import type Stripe from "stripe";
import { reconcileWithStripe } from "@/lib/billing/reconcile";
import { baseOrg, FakeRepo, invoice, makeDeps, subscription } from "../helpers/fake-billing";

function setup(org = baseOrg({ stripe_subscription_id: "sub_1" })) {
  const repo = new FakeRepo();
  repo.orgs.set(org.id, org);
  return repo;
}

describe("reconcileWithStripe", () => {
  it("aplica un impago perdido (sub past_due, org activa)", async () => {
    const repo = setup();
    const { deps } = makeDeps(repo);
    const sub = subscription({
      orgId: "org_1",
      status: "past_due",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 2 }],
    });
    const report = await reconcileWithStripe(deps, {
      listOrgsWithSubscription: async () => [...repo.orgs.values()],
      retrieveSubscription: async () => sub,
      latestInvoice: async () => ({ ...invoice({}), status: "open" }) as Stripe.Invoice,
    });
    expect(report.changed).toEqual([{ organizationId: "org_1", action: "payment_failed" }]);
    expect(repo.orgs.get("org_1")?.status).toBe("past_due");
    expect(repo.orgs.get("org_1")?.grace_until).not.toBeNull();
  });

  it("aplica un pago perdido (sub activa, org bloqueada)", async () => {
    const repo = setup(baseOrg({ stripe_subscription_id: "sub_1", status: "locked" }));
    const { deps } = makeDeps(repo);
    const sub = subscription({
      orgId: "org_1",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 2 }],
    });
    const report = await reconcileWithStripe(deps, {
      listOrgsWithSubscription: async () => [...repo.orgs.values()],
      retrieveSubscription: async () => sub,
      latestInvoice: async () =>
        ({ ...invoice({ amountPaid: 100 }), status: "paid" }) as Stripe.Invoice,
    });
    expect(report.changed).toEqual([{ organizationId: "org_1", action: "reactivated" }]);
    expect(repo.orgs.get("org_1")?.status).toBe("active");
  });

  it("aplica una baja perdida", async () => {
    const repo = setup();
    const { deps } = makeDeps(repo);
    repo.modules.push({
      organization_id: "org_1",
      module_key: "pipeline",
      seats: 2,
      status: "active",
      source: "stripe",
      trial_ends_at: null,
      current_period_end: null,
      cancel_at_period_end: false,
      stripe_subscription_item_id: "si_1",
      stripe_price_id: "p",
      unit_amount_cents: 3900,
    });
    const sub = subscription({
      orgId: "org_1",
      status: "canceled",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 2 }],
    });
    await reconcileWithStripe(deps, {
      listOrgsWithSubscription: async () => [...repo.orgs.values()],
      retrieveSubscription: async () => sub,
      latestInvoice: async () => null,
    });
    expect(repo.orgs.get("org_1")?.status).toBe("canceled");
  });

  it("sin cambios cuando todo cuadra; los errores no paran el resto", async () => {
    const repo = setup();
    repo.orgs.set(
      "org_2",
      baseOrg({ id: "org_2", stripe_customer_id: "cus_2", stripe_subscription_id: "sub_2" }),
    );
    const { deps } = makeDeps(repo);
    const report = await reconcileWithStripe(deps, {
      listOrgsWithSubscription: async () => [...repo.orgs.values()],
      retrieveSubscription: async (id) => {
        if (id === "sub_2") throw new Error("boom");
        return subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 1 }],
        });
      },
      latestInvoice: async () => null,
    });
    expect(report.checked).toBe(2);
    expect(report.changed).toEqual([]);
    expect(report.errors).toEqual([{ organizationId: "org_2", message: "boom" }]);
  });
});
