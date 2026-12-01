import { describe, expect, it } from "vitest";
import { notificationBody, notificationSubject } from "@/lib/notifications/format";

const nbsp = (s: string) => s.replace(/ /g, " ");

describe("asuntos de los avisos", () => {
  it("nueva venta", () => {
    const s = notificationSubject("new_sale", {
      organization_name: "Distribuciones Mallorca SL",
      modules: [
        { key: "captacion_reactivacion", seats: 3 },
        { key: "pipeline", seats: 3 },
      ],
      seats_total: 6,
      monthly_amount_cents: 26400,
      currency: "eur",
    });
    expect(nbsp(s)).toBe(
      "Nueva venta: Distribuciones Mallorca SL · Captación y reactivación + Pipeline · 6 asientos · 264,00 €/mes",
    );
  });

  it("impago", () => {
    expect(
      nbsp(
        notificationSubject("payment_failed", {
          organization_name: "Acme",
          amount_cents: 11700,
          currency: "eur",
        }),
      ),
    ).toBe("Impago: Acme · 117,00 €");
  });

  it("un asiento en singular", () => {
    expect(
      notificationSubject("module_added", {
        organization_name: "A",
        modules: [{ key: "pipeline", seats: 1 }],
        monthly_amount_cents: 3900,
      }),
    ).toContain("1 asiento ·");
  });

  it.each(["locked", "reactivated", "canceled"] as const)("%s tiene asunto", (type) => {
    expect(notificationSubject(type, { organization_name: "Acme" })).toContain("Acme");
  });

  it("el cuerpo incluye la fecha de gracia y el enlace", () => {
    const b = notificationBody(
      "payment_failed",
      { organization_name: "Acme", amount_cents: 100, grace_until: "2026-12-08T12:00:00Z" },
      "https://app/admin",
    );
    expect(b).toContain("8 de diciembre de 2026");
    expect(b).toContain("https://app/admin");
  });
});
