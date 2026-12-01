import { describe, expect, it } from "vitest";
import {
  accessLevel,
  computeEntitlements,
  isModuleRowEnabled,
  isPathAllowedWhenLocked,
  seatLimit,
  type OrgBillingState,
  type OrgModuleRow,
} from "@/lib/entitlements-core";

const NOW = new Date("2026-12-01T12:00:00Z");
const FUTURE = "2026-12-08T12:00:00Z";
const PAST = "2026-11-30T12:00:00Z";

const active: OrgBillingState = { status: "active", grace_until: null };
const inGrace: OrgBillingState = { status: "past_due", grace_until: FUTURE };
const graceExpired: OrgBillingState = { status: "past_due", grace_until: PAST };
const graceNull: OrgBillingState = { status: "past_due", grace_until: null };
const locked: OrgBillingState = { status: "locked", grace_until: null };
const canceled: OrgBillingState = { status: "canceled", grace_until: null };

function row(partial: Partial<OrgModuleRow> & Pick<OrgModuleRow, "module_key">): OrgModuleRow {
  return {
    seats: 3,
    status: "active",
    source: "stripe",
    trial_ends_at: null,
    current_period_end: FUTURE,
    ...partial,
  };
}

describe("accessLevel", () => {
  it.each([
    [active, "full"],
    [inGrace, "grace"],
    [graceExpired, "locked"],
    [graceNull, "locked"],
    [locked, "locked"],
    [canceled, "canceled"],
  ] as const)("%o → %s", (org, expected) => {
    expect(accessLevel(org, NOW)).toBe(expected);
  });
});

describe("isModuleRowEnabled", () => {
  const cases: Array<[string, OrgModuleRow, OrgBillingState, boolean]> = [
    ["active en org activa", row({ module_key: "pipeline" }), active, true],
    ["trialing sin fecha", row({ module_key: "pipeline", status: "trialing" }), active, true],
    [
      "trialing vigente",
      row({ module_key: "pipeline", status: "trialing", trial_ends_at: FUTURE }),
      active,
      true,
    ],
    [
      "trialing caducada",
      row({ module_key: "pipeline", status: "trialing", trial_ends_at: PAST }),
      active,
      false,
    ],
    ["past_due en gracia", row({ module_key: "pipeline", status: "past_due" }), inGrace, true],
    [
      "past_due con gracia vencida",
      row({ module_key: "pipeline", status: "past_due" }),
      graceExpired,
      false,
    ],
    ["locked", row({ module_key: "pipeline", status: "locked" }), active, false],
    ["canceled", row({ module_key: "pipeline", status: "canceled" }), active, false],
    ["active en org bloqueada", row({ module_key: "pipeline" }), locked, false],
    ["active en org cancelada", row({ module_key: "pipeline" }), canceled, false],
    ["manual active", row({ module_key: "pipeline", source: "manual" }), active, true],
  ];
  it.each(cases)("%s", (_label, r, org, expected) => {
    expect(isModuleRowEnabled(r, org, NOW)).toBe(expected);
  });
});

describe("seatLimit", () => {
  it("es 1 sin módulos", () => {
    expect(seatLimit([], active, NOW)).toBe(1);
  });
  it("es el máximo de los módulos habilitados", () => {
    const rows = [
      row({ module_key: "pipeline", seats: 2 }),
      row({ module_key: "captacion_reactivacion", seats: 5 }),
      row({ module_key: "informes", seats: 9, status: "canceled" }),
    ];
    expect(seatLimit(rows, active, NOW)).toBe(5);
  });
  it("vuelve a 1 si la organización está bloqueada", () => {
    expect(seatLimit([row({ module_key: "pipeline", seats: 8 })], locked, NOW)).toBe(1);
  });
});

describe("computeEntitlements", () => {
  it("organización nueva sin módulos", () => {
    const e = computeEntitlements({ org: active, modules: [], seatsUsed: 1, now: NOW });
    expect(e.access).toBe("full");
    expect(e.canUseApp).toBe(true);
    expect(e.enabledModules).toEqual([]);
    expect(e.modules.pipeline.enabled).toBe(false);
    expect(e.modules.pipeline.status).toBeNull();
    expect(e.seats).toEqual({ limit: 1, used: 1, available: 0 });
  });

  it("organización activa con un módulo", () => {
    const e = computeEntitlements({
      org: active,
      modules: [row({ module_key: "captacion_reactivacion", seats: 4 })],
      seatsUsed: 2,
      now: NOW,
    });
    expect(e.enabledModules).toEqual(["captacion_reactivacion"]);
    expect(e.modules.captacion_reactivacion).toMatchObject({
      enabled: true,
      seats: 4,
      source: "stripe",
    });
    expect(e.seats).toEqual({ limit: 4, used: 2, available: 2 });
    expect(e.graceUntil).toBeNull();
    expect(e.isLocked).toBe(false);
  });

  it("en gracia: banner con fecha y módulos accesibles", () => {
    const e = computeEntitlements({
      org: inGrace,
      modules: [row({ module_key: "pipeline", status: "past_due" })],
      seatsUsed: 1,
      now: NOW,
    });
    expect(e.access).toBe("grace");
    expect(e.inGrace).toBe(true);
    expect(e.graceUntil).toBe(FUTURE);
    expect(e.canUseApp).toBe(true);
    expect(e.modules.pipeline.enabled).toBe(true);
  });

  it("gracia vencida sin cron: se trata como bloqueada", () => {
    const e = computeEntitlements({
      org: graceExpired,
      modules: [row({ module_key: "pipeline", status: "past_due" })],
      seatsUsed: 1,
      now: NOW,
    });
    expect(e.access).toBe("locked");
    expect(e.isLocked).toBe(true);
    expect(e.canUseApp).toBe(false);
    expect(e.enabledModules).toEqual([]);
  });

  it("bloqueada: ningún módulo", () => {
    const e = computeEntitlements({
      org: locked,
      modules: [row({ module_key: "pipeline" }), row({ module_key: "captacion_reactivacion" })],
      seatsUsed: 3,
      now: NOW,
    });
    expect(e.isLocked).toBe(true);
    expect(e.canUseApp).toBe(false);
    expect(e.enabledModules).toEqual([]);
    expect(e.seats.available).toBe(0);
  });

  it("cancelada: sin acceso pero distinta de bloqueada", () => {
    const e = computeEntitlements({ org: canceled, modules: [], seatsUsed: 1, now: NOW });
    expect(e.access).toBe("canceled");
    expect(e.isLocked).toBe(true);
    expect(e.canUseApp).toBe(false);
  });

  it("prueba manual vigente y caducada", () => {
    const e = computeEntitlements({
      org: active,
      modules: [
        row({
          module_key: "pipeline",
          status: "trialing",
          source: "manual",
          trial_ends_at: FUTURE,
        }),
        row({
          module_key: "captacion_reactivacion",
          status: "trialing",
          source: "manual",
          trial_ends_at: PAST,
        }),
      ],
      seatsUsed: 1,
      now: NOW,
    });
    expect(e.modules.pipeline.enabled).toBe(true);
    expect(e.modules.pipeline.trialEndsAt).toBe(FUTURE);
    expect(e.modules.captacion_reactivacion.enabled).toBe(false);
  });

  it("cancelación al final del periodo mantiene el acceso", () => {
    const e = computeEntitlements({
      org: active,
      modules: [row({ module_key: "pipeline", cancel_at_period_end: true })],
      seatsUsed: 1,
      now: NOW,
    });
    expect(e.modules.pipeline.enabled).toBe(true);
    expect(e.modules.pipeline.cancelAtPeriodEnd).toBe(true);
  });

  it("asientos ocupados por encima del límite no dan negativos", () => {
    const e = computeEntitlements({
      org: active,
      modules: [row({ module_key: "pipeline", seats: 2 })],
      seatsUsed: 5,
      now: NOW,
    });
    expect(e.seats.available).toBe(0);
  });
});

describe("isPathAllowedWhenLocked", () => {
  it.each([
    ["billing", true],
    ["/billing", true],
    ["billing/success", true],
    ["account", true],
    ["", false],
    ["companies", false],
    ["settings", false],
    ["pipeline", false],
  ])("%s → %s", (path, expected) => {
    expect(isPathAllowedWhenLocked(path)).toBe(expected);
  });
});
