import { beforeEach, describe, expect, it } from "vitest";
import { processStripeEvent } from "@/lib/billing/webhook-handler";
import { baseOrg, event, FakeRepo, invoice, makeDeps, subscription } from "../helpers/fake-billing";

const NOW = new Date("2026-12-01T12:00:00Z");

let repo: FakeRepo;

beforeEach(() => {
  repo = new FakeRepo();
  repo.orgs.set("org_1", baseOrg());
});

describe("idempotencia y eventos no gestionados", () => {
  it("ignora tipos no gestionados sin registrarlos", async () => {
    const { deps } = makeDeps(repo);
    const r = await processStripeEvent(event("customer.created", {}), deps);
    expect(r).toEqual({ status: "ignored", reason: "unhandled_type" });
    expect(repo.events.size).toBe(0);
  });

  it("procesa una sola vez el mismo event.id", async () => {
    const sub = subscription({
      orgId: "org_1",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 3 }],
    });
    const { deps } = makeDeps(repo);
    const ev = event("customer.subscription.created", sub, "evt_same");
    expect((await processStripeEvent(ev, deps)).status).toBe("processed");
    expect(await processStripeEvent(ev, deps)).toEqual({ status: "duplicate" });
    expect(repo.notifications).toHaveLength(1);
  });

  it("libera el evento si el proceso falla, para que Stripe reintente", async () => {
    const { deps } = makeDeps(repo, {}); // sin la suscripción → retrieve falla
    const session = {
      id: "cs_1",
      mode: "subscription",
      client_reference_id: "org_1",
      customer: "cus_1",
      subscription: "sub_missing",
      metadata: {},
    };
    await expect(
      processStripeEvent(event("checkout.session.completed", session, "evt_fail"), deps),
    ).rejects.toThrow();
    expect(repo.events.has("evt_fail")).toBe(false);
  });

  it("ignora eventos de organizaciones desconocidas", async () => {
    const sub = subscription({
      customer: "cus_unknown",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 1 }],
    });
    const { deps } = makeDeps(repo);
    expect(await processStripeEvent(event("customer.subscription.created", sub), deps)).toEqual({
      status: "ignored",
      reason: "organization_not_found",
    });
  });
});

describe("checkout.session.completed", () => {
  it("vincula cliente y suscripción y sincroniza módulos sin notificar", async () => {
    repo.orgs.set("org_1", baseOrg({ stripe_customer_id: null }));
    const sub = subscription({
      orgId: "org_1",
      items: [{ id: "si_1", moduleKey: "captacion_reactivacion", quantity: 2 }],
    });
    const { deps } = makeDeps(repo, { sub_1: sub });
    const session = {
      id: "cs_1",
      mode: "subscription",
      client_reference_id: "org_1",
      customer: "cus_1",
      subscription: "sub_1",
      metadata: {},
    };
    await processStripeEvent(event("checkout.session.completed", session), deps);
    expect(repo.orgs.get("org_1")).toMatchObject({
      stripe_customer_id: "cus_1",
      stripe_subscription_id: "sub_1",
    });
    expect(repo.module("org_1", "captacion_reactivacion")).toMatchObject({
      status: "active",
      seats: 2,
      source: "stripe",
      stripe_subscription_item_id: "si_1",
    });
    expect(repo.notifications).toHaveLength(0);
    expect(repo.audit.map((a) => a.action)).toContain("billing.checkout_completed");
  });

  it("ignora sesiones de pago único", async () => {
    const { deps } = makeDeps(repo);
    const r = await processStripeEvent(
      event("checkout.session.completed", { id: "cs", mode: "payment" }),
      deps,
    );
    expect(r).toEqual({ status: "ignored", reason: "not_subscription" });
  });
});

describe("customer.subscription.created / updated", () => {
  it("created → módulos activos y aviso de nueva venta con importe", async () => {
    const sub = subscription({
      orgId: "org_1",
      items: [
        { id: "si_1", moduleKey: "captacion_reactivacion", quantity: 3, unitAmount: 4900 },
        { id: "si_2", moduleKey: "pipeline", quantity: 3, unitAmount: 3900 },
      ],
    });
    const { deps, dispatched } = makeDeps(repo);
    await processStripeEvent(event("customer.subscription.created", sub), deps);
    expect(repo.module("org_1", "pipeline")).toMatchObject({
      status: "active",
      seats: 3,
      unit_amount_cents: 3900,
    });
    expect(repo.notifications).toHaveLength(1);
    expect(repo.notifications[0]).toMatchObject({
      type: "new_sale",
      organization_id: "org_1",
      payload: {
        organization_name: "Distribuciones Mallorca SL",
        seats_total: 6,
        monthly_amount_cents: 26400,
        currency: "eur",
      },
    });
    expect(dispatched).toEqual(["n1"]);
    expect(repo.orgs.get("org_1")?.stripe_subscription_id).toBe("sub_1");
  });

  it("created incompleta no da acceso", async () => {
    const sub = subscription({
      orgId: "org_1",
      status: "incomplete",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 1 }],
    });
    const { deps } = makeDeps(repo);
    await processStripeEvent(event("customer.subscription.created", sub), deps);
    expect(repo.module("org_1", "pipeline")).toBeUndefined();
    expect(repo.notifications).toHaveLength(0);
  });

  it("updated con un módulo nuevo → aviso module_added solo de ese módulo", async () => {
    const { deps } = makeDeps(repo);
    await processStripeEvent(
      event(
        "customer.subscription.created",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "captacion_reactivacion", quantity: 2 }],
        }),
      ),
      deps,
    );
    await processStripeEvent(
      event(
        "customer.subscription.updated",
        subscription({
          orgId: "org_1",
          items: [
            { id: "si_1", moduleKey: "captacion_reactivacion", quantity: 2 },
            { id: "si_2", moduleKey: "pipeline", quantity: 2 },
          ],
        }),
      ),
      deps,
    );
    expect(repo.notifications.map((n) => n.type)).toEqual(["new_sale", "module_added"]);
    expect(repo.notifications[1]?.payload.modules).toEqual([{ key: "pipeline", seats: 2 }]);
  });

  it("updated con cambio de asientos → sin aviso, queda en auditoría", async () => {
    const { deps } = makeDeps(repo);
    await processStripeEvent(
      event(
        "customer.subscription.created",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 2 }],
        }),
      ),
      deps,
    );
    await processStripeEvent(
      event(
        "customer.subscription.updated",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 5 }],
        }),
      ),
      deps,
    );
    expect(repo.module("org_1", "pipeline")?.seats).toBe(5);
    expect(repo.notifications).toHaveLength(1);
    const last = repo.audit.at(-1);
    expect(last?.action).toBe("billing.subscription_updated");
    expect(last?.details.seat_changes).toEqual([{ key: "pipeline", from: 2, to: 5 }]);
  });

  it("updated sin una línea → ese módulo queda cancelado", async () => {
    const { deps } = makeDeps(repo);
    await processStripeEvent(
      event(
        "customer.subscription.created",
        subscription({
          orgId: "org_1",
          items: [
            { id: "si_1", moduleKey: "captacion_reactivacion", quantity: 2 },
            { id: "si_2", moduleKey: "pipeline", quantity: 2 },
          ],
        }),
      ),
      deps,
    );
    await processStripeEvent(
      event(
        "customer.subscription.updated",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "captacion_reactivacion", quantity: 2 }],
        }),
      ),
      deps,
    );
    expect(repo.module("org_1", "pipeline")?.status).toBe("canceled");
    expect(repo.module("org_1", "captacion_reactivacion")?.status).toBe("active");
  });

  it("updated con cancelación al final del periodo mantiene acceso", async () => {
    const { deps } = makeDeps(repo);
    await processStripeEvent(
      event(
        "customer.subscription.updated",
        subscription({
          orgId: "org_1",
          cancelAtPeriodEnd: true,
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 1 }],
        }),
      ),
      deps,
    );
    expect(repo.module("org_1", "pipeline")).toMatchObject({
      status: "active",
      cancel_at_period_end: true,
    });
  });

  it("no pisa módulos manuales de otros módulos", async () => {
    repo.modules.push({
      organization_id: "org_1",
      module_key: "pipeline",
      seats: 5,
      status: "trialing",
      source: "manual",
      trial_ends_at: "2026-12-20T00:00:00Z",
      current_period_end: null,
      cancel_at_period_end: false,
      stripe_subscription_item_id: null,
      stripe_price_id: null,
      unit_amount_cents: null,
    });
    const { deps } = makeDeps(repo);
    await processStripeEvent(
      event(
        "customer.subscription.created",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "captacion_reactivacion", quantity: 1 }],
        }),
      ),
      deps,
    );
    expect(repo.module("org_1", "pipeline")).toMatchObject({
      status: "trialing",
      source: "manual",
    });
  });

  it("una organización cancelada que vuelve a contratar se reactiva", async () => {
    repo.orgs.set("org_1", baseOrg({ status: "canceled", canceled_at: "2026-11-01T00:00:00Z" }));
    const { deps } = makeDeps(repo);
    await processStripeEvent(
      event(
        "customer.subscription.created",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 1 }],
        }),
      ),
      deps,
    );
    expect(repo.orgs.get("org_1")).toMatchObject({ status: "active", canceled_at: null });
  });
});

describe("customer.subscription.deleted", () => {
  it("cancela módulos y la organización si no le queda ninguno", async () => {
    const { deps } = makeDeps(repo, {}, NOW);
    const sub = subscription({
      orgId: "org_1",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 2 }],
    });
    await processStripeEvent(event("customer.subscription.created", sub), deps);
    await processStripeEvent(
      event("customer.subscription.deleted", { ...sub, status: "canceled" }),
      deps,
    );
    expect(repo.module("org_1", "pipeline")?.status).toBe("canceled");
    expect(repo.orgs.get("org_1")).toMatchObject({
      status: "canceled",
      canceled_at: NOW.toISOString(),
      stripe_subscription_id: null,
    });
    expect(repo.notifications.at(-1)?.type).toBe("canceled");
  });

  it("mantiene la organización activa si conserva un módulo manual", async () => {
    repo.modules.push({
      organization_id: "org_1",
      module_key: "captacion_reactivacion",
      seats: 2,
      status: "active",
      source: "manual",
      trial_ends_at: null,
      current_period_end: null,
      cancel_at_period_end: false,
      stripe_subscription_item_id: null,
      stripe_price_id: null,
      unit_amount_cents: null,
    });
    const { deps } = makeDeps(repo);
    const sub = subscription({
      orgId: "org_1",
      items: [{ id: "si_1", moduleKey: "pipeline", quantity: 2 }],
    });
    await processStripeEvent(event("customer.subscription.created", sub), deps);
    await processStripeEvent(
      event("customer.subscription.deleted", { ...sub, status: "canceled" }),
      deps,
    );
    expect(repo.orgs.get("org_1")?.status).toBe("active");
    expect(repo.module("org_1", "captacion_reactivacion")?.status).toBe("active");
  });
});

describe("invoice.payment_failed / invoice.paid", () => {
  async function withActiveSub() {
    const { deps, dispatched } = makeDeps(repo, {}, NOW);
    await processStripeEvent(
      event(
        "customer.subscription.created",
        subscription({
          orgId: "org_1",
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 3 }],
        }),
      ),
      deps,
    );
    return { deps, dispatched };
  }

  it("primer fallo → past_due con 7 días de gracia y aviso de impago", async () => {
    const { deps } = await withActiveSub();
    await processStripeEvent(event("invoice.payment_failed", invoice({ amountDue: 11700 })), deps);
    const org = repo.orgs.get("org_1");
    expect(org?.status).toBe("past_due");
    expect(org?.grace_until).toBe("2026-12-08T12:00:00.000Z");
    expect(repo.module("org_1", "pipeline")?.status).toBe("past_due");
    expect(repo.notifications.at(-1)).toMatchObject({
      type: "payment_failed",
      payload: { amount_cents: 11700, currency: "eur" },
    });
  });

  it("reintentos fallidos no amplían la gracia ni repiten el aviso", async () => {
    const { deps } = await withActiveSub();
    await processStripeEvent(event("invoice.payment_failed", invoice({})), deps);
    const later = makeDeps(repo, {}, new Date("2026-12-04T12:00:00Z")).deps;
    await processStripeEvent(event("invoice.payment_failed", invoice({})), later);
    expect(repo.orgs.get("org_1")?.grace_until).toBe("2026-12-08T12:00:00.000Z");
    expect(repo.notifications.filter((n) => n.type === "payment_failed")).toHaveLength(1);
    expect(repo.audit.at(-1)?.action).toBe("billing.payment_retry_failed");
  });

  it("pago tras impago → active, sin gracia y aviso de reactivación", async () => {
    const { deps } = await withActiveSub();
    await processStripeEvent(event("invoice.payment_failed", invoice({})), deps);
    await processStripeEvent(event("invoice.paid", invoice({ amountPaid: 11700 })), deps);
    expect(repo.orgs.get("org_1")).toMatchObject({ status: "active", grace_until: null });
    expect(repo.module("org_1", "pipeline")?.status).toBe("active");
    expect(repo.notifications.at(-1)?.type).toBe("reactivated");
  });

  it("pago de una organización bloqueada la desbloquea", async () => {
    const { deps } = await withActiveSub();
    repo.orgs.set("org_1", { ...repo.orgs.get("org_1")!, status: "locked", grace_until: null });
    const m = repo.module("org_1", "pipeline")!;
    m.status = "locked";
    await processStripeEvent(event("invoice.paid", invoice({ amountPaid: 11700 })), deps);
    expect(repo.orgs.get("org_1")?.status).toBe("active");
    expect(repo.module("org_1", "pipeline")?.status).toBe("active");
    expect(repo.notifications.at(-1)).toMatchObject({
      type: "reactivated",
      payload: { previous_status: "locked" },
    });
  });

  it("pago normal de una organización al día solo se audita", async () => {
    const { deps } = await withActiveSub();
    const before = repo.notifications.length;
    await processStripeEvent(event("invoice.paid", invoice({ amountPaid: 11700 })), deps);
    expect(repo.notifications.length).toBe(before);
    expect(repo.audit.at(-1)?.action).toBe("billing.invoice_paid");
  });

  it("subscription.updated en past_due no desbloquea un módulo bloqueado por el cron", async () => {
    const { deps } = await withActiveSub();
    repo.orgs.set("org_1", { ...repo.orgs.get("org_1")!, status: "locked" });
    repo.module("org_1", "pipeline")!.status = "locked";
    await processStripeEvent(
      event(
        "customer.subscription.updated",
        subscription({
          orgId: "org_1",
          status: "past_due",
          items: [{ id: "si_1", moduleKey: "pipeline", quantity: 3 }],
        }),
      ),
      deps,
    );
    expect(repo.module("org_1", "pipeline")?.status).toBe("locked");
  });
});
