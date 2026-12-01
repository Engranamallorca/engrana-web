/**
 * Normalización de datos para detectar duplicados (CIF/VAT, teléfono,
 * email y dominio). Debe coincidir con normalize_tax_id / normalize_domain
 * de la migración 0004.
 */
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";

export function normalizeTaxId(v: string | null | undefined): string | null {
  const out = (v ?? "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  return out === "" ? null : out;
}

export function normalizeEmail(v: string | null | undefined): string | null {
  const out = (v ?? "").trim().toLowerCase();
  return out === "" ? null : out;
}

export function normalizeDomain(v: string | null | undefined): string | null {
  let s = (v ?? "").trim().toLowerCase();
  s = s.replace(/^[a-z]+:\/\//, "");
  s = s.replace(/^(www\.|[^@]*@)/, "");
  s = s.replace(/[/:?#].*$/, "");
  return s === "" ? null : s;
}

/** Dominios de correo genéricos: no sirven para identificar una empresa. */
const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "hotmail.com",
  "hotmail.es",
  "outlook.com",
  "outlook.es",
  "live.com",
  "yahoo.com",
  "yahoo.es",
  "icloud.com",
  "me.com",
  "aol.com",
  "gmx.com",
  "gmx.es",
  "proton.me",
  "protonmail.com",
  "telefonica.net",
  "movistar.es",
]);

export function companyDomainFromEmail(email: string | null | undefined): string | null {
  const domain = normalizeDomain(email && email.includes("@") ? email.split("@")[1] : null);
  return domain && !FREE_EMAIL_DOMAINS.has(domain) ? domain : null;
}

/** Teléfono a E.164 con el país por defecto de la organización. */
export function normalizePhone(
  v: string | null | undefined,
  defaultCountry: string = "ES",
): string | null {
  const raw = (v ?? "").trim();
  if (raw === "") return null;
  const parsed = parsePhoneNumberFromString(raw.replace(/^00/, "+"), defaultCountry as CountryCode);
  if (parsed && parsed.isPossible()) return parsed.number;
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 6 ? digits : null;
}
