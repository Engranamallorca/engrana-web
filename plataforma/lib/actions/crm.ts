"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { dbError, runAction, type ActionResult } from "@/lib/actions";
import { ActionError, requireWritableOrg } from "@/lib/org-context";
import { normalizePhone } from "@/lib/normalize";
import { companySchema, contactSchema, formToObject } from "@/lib/schemas/crm";
import { mapRows, IMPORT_FIELDS, type ImportField } from "@/lib/import/columns";
import { analyzeImport, type AnalyzedRow, type ExistingCompanyKey } from "@/lib/import/dedupe";

const COMPANY_KEYS = [
  "name",
  "tax_id",
  "website",
  "region",
  "country",
  "sector",
  "phone",
  "email",
  "source",
  "consent_basis",
] as const;
const CONTACT_KEYS = [
  "name",
  "company_id",
  "email",
  "phone",
  "role",
  "source",
  "consent_basis",
] as const;

function revalidateCrm(slug: string) {
  revalidatePath(`/[locale]/${slug}/companies`, "page");
  revalidatePath(`/[locale]/${slug}/contacts`, "page");
}

export async function saveCompany(
  slug: string,
  id: string | null,
  _: unknown,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug);
    const input = companySchema.parse(formToObject(formData, COMPANY_KEYS));
    const row = {
      ...input,
      phone_normalized: normalizePhone(input.phone, input.country ?? ctx.org.country),
    };
    const supabase = await createClient();
    if (id) {
      const { error } = await supabase
        .from("companies")
        .update(row)
        .eq("id", id)
        .eq("organization_id", ctx.org.id);
      dbError(error);
      revalidateCrm(slug);
      return { id };
    }
    const { data, error } = await supabase
      .from("companies")
      .insert({
        ...row,
        organization_id: ctx.org.id,
        created_by: ctx.userId,
        owner_user_id: ctx.userId,
        source: row.source ?? "manual",
      })
      .select("id")
      .single();
    dbError(error);
    revalidateCrm(slug);
    return { id: data!.id };
  });
}

export async function deleteCompany(slug: string, id: string): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin", "manager"]);
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("companies")
      .delete()
      .eq("id", id)
      .eq("organization_id", ctx.org.id)
      .select("id");
    dbError(error);
    if (!data?.length) throw new ActionError("errors.forbidden");
    revalidateCrm(slug);
  });
}

export async function saveContact(
  slug: string,
  id: string | null,
  _: unknown,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug);
    const input = contactSchema.parse(formToObject(formData, CONTACT_KEYS));
    const row = { ...input, phone_normalized: normalizePhone(input.phone, ctx.org.country) };
    const supabase = await createClient();
    if (id) {
      const { error } = await supabase
        .from("contacts")
        .update(row)
        .eq("id", id)
        .eq("organization_id", ctx.org.id);
      dbError(error);
      revalidateCrm(slug);
      return { id };
    }
    const { data, error } = await supabase
      .from("contacts")
      .insert({
        ...row,
        organization_id: ctx.org.id,
        created_by: ctx.userId,
        owner_user_id: ctx.userId,
        source: row.source ?? "manual",
      })
      .select("id")
      .single();
    dbError(error);
    revalidateCrm(slug);
    return { id: data!.id };
  });
}

export async function deleteContact(slug: string, id: string): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin", "manager"]);
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contacts")
      .delete()
      .eq("id", id)
      .eq("organization_id", ctx.org.id)
      .select("id");
    dbError(error);
    if (!data?.length) throw new ActionError("errors.forbidden");
    revalidateCrm(slug);
  });
}

/** Marca o quita la baja de comunicaciones comerciales (RGPD). */
export async function setContactUnsubscribed(
  slug: string,
  id: string,
  unsubscribed: boolean,
): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug);
    const supabase = await createClient();
    const { error } = await supabase
      .from("contacts")
      .update({ unsubscribed_at: unsubscribed ? new Date().toISOString() : null })
      .eq("id", id)
      .eq("organization_id", ctx.org.id);
    dbError(error);
    revalidateCrm(slug);
  });
}

// ---------------------------------------------------------------------
// Importación CSV / Excel
// ---------------------------------------------------------------------

const MAX_IMPORT_ROWS = 5000;

const importPayloadSchema = z.object({
  rows: z.array(z.array(z.string().max(1000))).max(MAX_IMPORT_ROWS),
  mapping: z.array(z.enum(IMPORT_FIELDS).nullable()),
});

async function loadExistingKeys(orgId: string): Promise<ExistingCompanyKey[]> {
  const supabase = await createClient();
  const out: ExistingCompanyKey[] = [];
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await supabase
      .from("companies")
      .select("id, name, tax_id_normalized, email_normalized, phone_normalized, domain")
      .eq("organization_id", orgId)
      .range(from, from + page - 1);
    dbError(error);
    out.push(...(data ?? []));
    if (!data || data.length < page) break;
  }
  return out;
}

/** Paso 1: analiza el archivo y marca duplicados ("ya existe en tu cuenta"). */
export async function analyzeImportRows(
  slug: string,
  payload: { rows: string[][]; mapping: Array<ImportField | null> },
): Promise<ActionResult<{ rows: AnalyzedRow[] }>> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug);
    const input = importPayloadSchema.parse(payload);
    if (!input.mapping.includes("name")) throw new ActionError("errors.importNeedsName");
    const existing = await loadExistingKeys(ctx.org.id);
    return { rows: analyzeImport(mapRows(input.rows, input.mapping), existing, ctx.org.country) };
  });
}

/** Paso 2: importa solo las filas nuevas (y, si se pide, los posibles duplicados por dominio). */
export async function commitImport(
  slug: string,
  payload: {
    rows: string[][];
    mapping: Array<ImportField | null>;
    includePossibleDuplicates: boolean;
    source: string;
    consentBasis: string;
  },
): Promise<ActionResult<{ companies: number; contacts: number; skipped: number }>> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug);
    const input = importPayloadSchema
      .extend({
        includePossibleDuplicates: z.boolean(),
        source: z.string().trim().min(1).max(120),
        consentBasis: z.enum([
          "legitimate_interest",
          "consent",
          "contract",
          "public_source",
          "other",
        ]),
      })
      .parse(payload);
    const existing = await loadExistingKeys(ctx.org.id);
    const analyzed = analyzeImport(mapRows(input.rows, input.mapping), existing, ctx.org.country);
    const toInsert = analyzed.filter(
      (r) =>
        r.verdict.status === "new" ||
        (input.includePossibleDuplicates && r.verdict.status === "possible_duplicate"),
    );

    const supabase = await createClient();
    let companies = 0;
    let contacts = 0;
    for (let i = 0; i < toInsert.length; i += 200) {
      const chunk = toInsert.slice(i, i + 200);
      const { data, error } = await supabase
        .from("companies")
        .insert(
          chunk.map(({ row }) => ({
            organization_id: ctx.org.id,
            name: row.name!.slice(0, 200),
            tax_id: row.tax_id ?? null,
            website: row.website ?? null,
            region: row.region ?? null,
            country:
              row.country && /^[A-Za-z]{2}$/.test(row.country) ? row.country.toUpperCase() : null,
            sector: row.sector ?? null,
            phone: row.phone ?? null,
            phone_normalized: row.phone_normalized,
            email: row.email_normalized,
            source: row.source ?? input.source,
            consent_basis: input.consentBasis,
            owner_user_id: ctx.userId,
            created_by: ctx.userId,
          })),
        )
        .select("id");
      dbError(error);
      companies += data?.length ?? 0;

      const contactRows = chunk
        .map(({ row }, j) => ({ row, companyId: data?.[j]?.id }))
        .filter(({ row, companyId }) => companyId && row.contact_name)
        .map(({ row, companyId }) => ({
          organization_id: ctx.org.id,
          company_id: companyId!,
          name: row.contact_name!.slice(0, 200),
          email: row.contact_email?.toLowerCase() ?? null,
          phone: row.contact_phone ?? null,
          phone_normalized: normalizePhone(row.contact_phone, ctx.org.country),
          role: row.contact_role ?? null,
          source: input.source,
          consent_basis: input.consentBasis,
          owner_user_id: ctx.userId,
          created_by: ctx.userId,
        }));
      if (contactRows.length > 0) {
        // Un contacto duplicado (email/teléfono) no debe abortar la importación.
        for (const c of contactRows) {
          const { error: cErr } = await supabase.from("contacts").insert(c);
          if (!cErr) contacts++;
          else if (cErr.code !== "23505") dbError(cErr);
        }
      }
    }

    revalidateCrm(slug);
    return { companies, contacts, skipped: analyzed.length - toInsert.length };
  });
}
