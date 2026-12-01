import { describe, expect, it } from "vitest";
import {
  computeAdminMetrics,
  monthlyFeeCents,
  type MetricsModule,
  type MetricsOrg,
} from "@/lib/admin/metrics";

const NOW = new Date("2026-12-15T12:00:00Z");

const orgs: MetricsOrg[] = [
  { id: "a", status: "active", grace_until: null, created_at: "2026-10-01T00:00:00Z" },
  {
    id: "b",
    status: "past_due",
    grace_until: "2026-12-18T00:00:00Z",
    created_at: "2026-11-01T00:00:00Z",
  },
  { id: "c", status: "locked", grace_until: null, created_at: "2026-09-01T00:00:00Z" },
  { id: "d", status: "canceled", grace_until: null, created_at: "2026-08-01T00:00:00Z" },
  { id: "e", status: "active", grace_until: null, created_at: "2026-12-02T00:00:00Z" },
];

const mod = (
  o: string,
  key: string,
  seats: number,
  amount: number | null,
  extra: Partial<MetricsModule> = {},
): MetricsModule => ({
  organization_id: o,
  module_key: key,
  seats,
  status: "active",
  source: "stripe",
  trial_ends_at: null,
  current_period_end: null,
  unit_amount_cents: amount,
  ...extra,
});

const modules: MetricsModule[] = [
  mod("a", "captacion_reactivacion", 3, 4900),
  mod("a", "pipeline", 3, 3900),
  mod("b", "pipeline", 2, 3900, { status: "past_due" }),
  mod("c", "pipeline", 5, 3900, { status: "locked" }),
  mod("d", "pipeline", 4, 3900, { status: "canceled" }),
  mod("e", "captacion_reactivacion", 2, null, {
    source: "manual",
    status: "trialing",
    trial_ends_at: "2026-12-30T00:00:00Z",
  }),
];

describe("computeAdminMetrics", () => {
  const m = computeAdminMetrics({
    orgs,
    modules,
    events: [
      { type: "new_sale", organization_id: "a", created_at: "2026-10-01T00:00:00Z" },
      { type: "new_sale", organization_id: "b", created_at: "2026-12-03T00:00:00Z" },
      { type: "canceled", organization_id: "d", created_at: "2026-12-05T00:00:00Z" },
    ],
    now: NOW,
  });

  it("MRR solo con líneas de Stripe que facturan (incluye impagos y bloqueadas, no pruebas ni bajas)", () => {
    // a: 3×49 + 3×39 = 264 · b: 2×39 = 78 · c: 5×39 = 195
    expect(m.mrrCents).toBe(26400 + 7800 + 19500);
  });
  it("estados de clientes", () => {
    expect(m.activeCustomers).toBe(2); // a y e (prueba manual)
    expect(m.inGrace).toBe(1);
    expect(m.locked).toBe(1);
    expect(m.canceled).toBe(1);
  });
  it("altas y bajas del mes", () => {
    expect(m.newThisMonth).toBe(1);
    expect(m.churnedThisMonth).toBe(1);
  });
  it("ingresos y asientos por módulo", () => {
    expect(m.revenueByModule.captacion_reactivacion).toBe(14700);
    expect(m.revenueByModule.pipeline).toBe(11700 + 7800 + 19500);
    expect(m.seatsByModule.pipeline).toBe(10);
  });
  it("cuota mensual de un cliente", () => {
    expect(monthlyFeeCents("a", modules, orgs[0])).toBe(26400);
    expect(monthlyFeeCents("d", modules, orgs[3])).toBe(0);
  });
});
