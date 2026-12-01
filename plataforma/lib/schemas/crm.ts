import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((v) => (v ? v : null));

export const CONSENT_BASES = [
  "legitimate_interest",
  "consent",
  "contract",
  "public_source",
  "other",
] as const;

export const companySchema = z.object({
  name: z.string().trim().min(1).max(200),
  tax_id: optionalText(32),
  website: optionalText(255),
  region: optionalText(120),
  country: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/)
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null))
    .transform((v) => v || null),
  sector: optionalText(120),
  phone: optionalText(40),
  email: z
    .email()
    .max(254)
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null))
    .transform((v) => v || null),
  source: optionalText(120),
  consent_basis: z
    .enum(CONSENT_BASES)
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null))
    .transform((v) => v || null),
});

export type CompanyInput = z.infer<typeof companySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  company_id: z
    .uuid()
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null))
    .transform((v) => v || null),
  email: z
    .email()
    .max(254)
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null))
    .transform((v) => v || null),
  phone: optionalText(40),
  role: optionalText(120),
  source: optionalText(120),
  consent_basis: z
    .enum(CONSENT_BASES)
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null))
    .transform((v) => v || null),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function formToObject(
  formData: FormData,
  keys: readonly string[],
): Record<string, string | null> {
  return Object.fromEntries(keys.map((k) => [k, (formData.get(k) as string | null) ?? null]));
}
