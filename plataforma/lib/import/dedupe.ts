/**
 * Detección de duplicados al importar empresas: contra lo que ya existe en
 * la cuenta y dentro del propio archivo.
 *  - CIF/VAT, email y teléfono normalizado → duplicado seguro (índice único).
 *  - Dominio (web o email corporativo) → posible duplicado (aviso).
 */
import type { ImportRow } from "./columns";
import {
  companyDomainFromEmail,
  normalizeDomain,
  normalizeEmail,
  normalizePhone,
  normalizeTaxId,
} from "@/lib/normalize";

export type MatchField = "tax_id" | "email" | "phone" | "domain";

export interface ExistingCompanyKey {
  id: string;
  name: string;
  tax_id_normalized: string | null;
  email_normalized: string | null;
  phone_normalized: string | null;
  domain: string | null;
}

export interface NormalizedImportRow extends ImportRow {
  tax_id_normalized: string | null;
  email_normalized: string | null;
  phone_normalized: string | null;
  domain: string | null;
}

export type RowVerdict =
  | { status: "new" }
  | { status: "invalid"; reason: "missing_name" }
  | { status: "exists"; field: MatchField; existingId: string; existingName: string }
  | { status: "possible_duplicate"; field: "domain"; existingId: string; existingName: string }
  | { status: "duplicate_in_file"; field: MatchField; firstRow: number };

export interface AnalyzedRow {
  index: number;
  row: NormalizedImportRow;
  verdict: RowVerdict;
}

export function normalizeImportRow(row: ImportRow, defaultCountry: string): NormalizedImportRow {
  const country = (row.country ?? "").trim().toUpperCase();
  const phoneCountry = /^[A-Z]{2}$/.test(country) ? country : defaultCountry;
  return {
    ...row,
    tax_id_normalized: normalizeTaxId(row.tax_id),
    email_normalized: normalizeEmail(row.email),
    phone_normalized: normalizePhone(row.phone, phoneCountry),
    domain: normalizeDomain(row.website) ?? companyDomainFromEmail(row.email),
  };
}

const STRICT_FIELDS = [
  ["tax_id", "tax_id_normalized"],
  ["email", "email_normalized"],
  ["phone", "phone_normalized"],
] as const;

export function analyzeImport(
  rows: ImportRow[],
  existing: ExistingCompanyKey[],
  defaultCountry = "ES",
): AnalyzedRow[] {
  const index: Record<MatchField, Map<string, ExistingCompanyKey>> = {
    tax_id: new Map(),
    email: new Map(),
    phone: new Map(),
    domain: new Map(),
  };
  for (const c of existing) {
    if (c.tax_id_normalized) index.tax_id.set(c.tax_id_normalized, c);
    if (c.email_normalized) index.email.set(c.email_normalized, c);
    if (c.phone_normalized) index.phone.set(c.phone_normalized, c);
    if (c.domain) index.domain.set(c.domain, c);
  }

  const seen: Record<MatchField, Map<string, number>> = {
    tax_id: new Map(),
    email: new Map(),
    phone: new Map(),
    domain: new Map(),
  };

  return rows.map((raw, i) => {
    const row = normalizeImportRow(raw, defaultCountry);
    const result = (verdict: RowVerdict): AnalyzedRow => ({ index: i, row, verdict });

    if (!row.name || row.name.trim() === "") {
      return result({ status: "invalid", reason: "missing_name" });
    }

    for (const [field, key] of STRICT_FIELDS) {
      const value = row[key];
      if (!value) continue;
      const match = index[field].get(value);
      if (match) {
        return result({ status: "exists", field, existingId: match.id, existingName: match.name });
      }
    }

    for (const [field, key] of STRICT_FIELDS) {
      const value = row[key];
      if (!value) continue;
      const first = seen[field].get(value);
      if (first !== undefined) {
        return result({ status: "duplicate_in_file", field, firstRow: first });
      }
    }
    for (const [field, key] of STRICT_FIELDS) {
      const value = row[key];
      if (value) seen[field].set(value, i);
    }

    if (row.domain) {
      const match = index.domain.get(row.domain);
      if (match) {
        return result({
          status: "possible_duplicate",
          field: "domain",
          existingId: match.id,
          existingName: match.name,
        });
      }
    }

    return result({ status: "new" });
  });
}
