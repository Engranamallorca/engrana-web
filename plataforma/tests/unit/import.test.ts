import { describe, expect, it } from "vitest";
import { detectColumns, mapRows } from "@/lib/import/columns";
import { analyzeImport, type ExistingCompanyKey } from "@/lib/import/dedupe";
import {
  companyDomainFromEmail,
  normalizeDomain,
  normalizePhone,
  normalizeTaxId,
} from "@/lib/normalize";

describe("normalización", () => {
  it("CIF/VAT", () => {
    expect(normalizeTaxId(" b-12.345.678 ")).toBe("B12345678");
    expect(normalizeTaxId("ESB12345678")).toBe("ESB12345678");
    expect(normalizeTaxId("")).toBeNull();
  });
  it("dominio", () => {
    expect(normalizeDomain("https://www.Acme.es/contacto?x=1")).toBe("acme.es");
    expect(normalizeDomain("acme.es")).toBe("acme.es");
    expect(normalizeDomain("info@acme.es")).toBe("acme.es");
    expect(normalizeDomain(null)).toBeNull();
  });
  it("dominio de email corporativo, no genérico", () => {
    expect(companyDomainFromEmail("ventas@acme.es")).toBe("acme.es");
    expect(companyDomainFromEmail("pepe@gmail.com")).toBeNull();
  });
  it("teléfono a E.164", () => {
    expect(normalizePhone("971 12 34 56", "ES")).toBe("+34971123456");
    expect(normalizePhone("+34 971-123-456", "ES")).toBe("+34971123456");
    expect(normalizePhone("0034971123456", "ES")).toBe("+34971123456");
    expect(normalizePhone("612345678", "ES")).toBe("+34612345678");
    expect(normalizePhone("", "ES")).toBeNull();
  });
});

describe("detectColumns", () => {
  it("reconoce cabeceras en español e inglés", () => {
    expect(
      detectColumns([
        "Empresa",
        "CIF",
        "Teléfono",
        "Correo",
        "Web",
        "Provincia",
        "Contacto",
        "Cargo",
        "Otra",
      ]),
    ).toEqual([
      "name",
      "tax_id",
      "phone",
      "email",
      "website",
      "region",
      "contact_name",
      "contact_role",
      null,
    ]);
    expect(detectColumns(["Company name", "VAT ID", "Phone", "Email"])).toEqual([
      "name",
      "tax_id",
      "phone",
      "email",
    ]);
  });
  it("no asigna dos columnas al mismo campo", () => {
    expect(detectColumns(["Nombre", "Empresa"])).toEqual(["name", null]);
  });
});

describe("analyzeImport", () => {
  const existing: ExistingCompanyKey[] = [
    {
      id: "c1",
      name: "Acme SL",
      tax_id_normalized: "B12345678",
      email_normalized: "info@acme.es",
      phone_normalized: "+34971123456",
      domain: "acme.es",
    },
  ];

  it("marca cada caso", () => {
    const rows = mapRows(
      [
        ["Nueva SA", "A11111111", "", "", ""],
        ["Acme por CIF", "b-12345678", "", "", ""],
        ["Acme por teléfono", "", "971 12 34 56", "", ""],
        ["Acme por email", "", "", "INFO@acme.es", ""],
        ["Acme por web", "", "", "", "https://www.acme.es"],
        ["Repetida en archivo", "A11111111", "", "", ""],
        ["", "C22222222", "", "", ""],
        ["Otra SL", "C33333333", "", "pepe@gmail.com", ""],
      ],
      ["name", "tax_id", "phone", "email", "website"],
    );
    // mapRows descarta filas totalmente vacías, aquí no hay ninguna.
    const out = analyzeImport(rows, existing, "ES").map((r) => r.verdict);
    expect(out[0]).toEqual({ status: "new" });
    expect(out[1]).toMatchObject({ status: "exists", field: "tax_id", existingId: "c1" });
    expect(out[2]).toMatchObject({ status: "exists", field: "phone", existingId: "c1" });
    expect(out[3]).toMatchObject({ status: "exists", field: "email", existingId: "c1" });
    expect(out[4]).toMatchObject({
      status: "possible_duplicate",
      field: "domain",
      existingName: "Acme SL",
    });
    expect(out[5]).toEqual({ status: "duplicate_in_file", field: "tax_id", firstRow: 0 });
    expect(out[6]).toEqual({ status: "invalid", reason: "missing_name" });
    expect(out[7]).toEqual({ status: "new" });
  });
});
