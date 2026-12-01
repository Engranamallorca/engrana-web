/**
 * Mapeo automático de cabeceras de CSV/Excel a campos de empresa/contacto.
 */
export const IMPORT_FIELDS = [
  "name",
  "tax_id",
  "website",
  "region",
  "country",
  "sector",
  "phone",
  "email",
  "source",
  "contact_name",
  "contact_email",
  "contact_phone",
  "contact_role",
] as const;

export type ImportField = (typeof IMPORT_FIELDS)[number];

const SYNONYMS: Record<ImportField, string[]> = {
  name: [
    "name",
    "nombre",
    "empresa",
    "company",
    "razon social",
    "razón social",
    "nombre empresa",
    "company name",
    "cliente",
  ],
  tax_id: [
    "tax_id",
    "cif",
    "nif",
    "vat",
    "vat id",
    "vat_id",
    "nif/cif",
    "cif/nif",
    "tax id",
    "nif-iva",
    "iva intracomunitario",
  ],
  website: ["website", "web", "url", "sitio web", "pagina web", "página web", "dominio", "domain"],
  region: ["region", "región", "provincia", "province", "state", "comunidad"],
  country: ["country", "pais", "país", "country code"],
  sector: ["sector", "industria", "industry", "actividad"],
  phone: ["phone", "telefono", "teléfono", "tel", "tlf", "telefono empresa", "company phone"],
  email: ["email", "correo", "e-mail", "mail", "email empresa", "company email"],
  source: ["source", "origen", "fuente"],
  contact_name: [
    "contact",
    "contacto",
    "contact name",
    "nombre contacto",
    "persona de contacto",
    "persona",
  ],
  contact_email: ["contact email", "email contacto", "correo contacto"],
  contact_phone: [
    "contact phone",
    "telefono contacto",
    "teléfono contacto",
    "movil",
    "móvil",
    "mobile",
  ],
  contact_role: ["role", "cargo", "puesto", "position", "job title", "title"],
};

function clean(h: string): string {
  return h
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[_\s]+/g, " ");
}

/** Devuelve, para cada cabecera, el campo detectado o null. */
export function detectColumns(headers: string[]): Array<ImportField | null> {
  const used = new Set<ImportField>();
  return headers.map((h) => {
    const c = clean(h);
    for (const field of IMPORT_FIELDS) {
      if (used.has(field)) continue;
      if (SYNONYMS[field].some((s) => clean(s) === c)) {
        used.add(field);
        return field;
      }
    }
    return null;
  });
}

export type ImportRow = Partial<Record<ImportField, string>>;

export function mapRows(rows: string[][], mapping: Array<ImportField | null>): ImportRow[] {
  return rows
    .map((cells) => {
      const out: ImportRow = {};
      mapping.forEach((field, i) => {
        const v = (cells[i] ?? "").toString().trim();
        if (field && v !== "") out[field] = v;
      });
      return out;
    })
    .filter((r) => Object.keys(r).length > 0);
}
