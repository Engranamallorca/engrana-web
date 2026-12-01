import "server-only";
import { z } from "zod";

/**
 * Variables de entorno de servidor, validadas con Zod.
 * Se leen bajo demanda para que una variable que falta solo rompa
 * la funcionalidad que la necesita (y con un mensaje claro).
 */
const boolish = z
  .string()
  .optional()
  .transform((v) => v === "true" || v === "1");

const serverSchema = z.object({
  APP_URL: z.url().default("http://localhost:3000"),
  SUPERADMIN_EMAIL: z.string().optional(),
  BILLING_GRACE_DAYS: z.coerce.number().int().min(0).max(60).default(7),
  CRON_SECRET: z.string().optional(),
  SUPPORT_MODE_SECRET: z.string().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  AUTH_GOOGLE_ENABLED: boolish,
  AUTH_MICROSOFT_ENABLED: boolish,
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_PORTAL_CONFIGURATION_ID: z.string().optional(),
  POSTMARK_SERVER_TOKEN: z.string().optional(),
  POSTMARK_FROM_EMAIL: z.string().optional(),
  POSTMARK_MESSAGE_STREAM: z.string().default("outbound"),
  NEXT_PUBLIC_VAPID_PUBLIC_KEY: z.string().optional(),
  VAPID_PRIVATE_KEY: z.string().optional(),
  VAPID_SUBJECT: z.string().default("mailto:avisos@engrana.es"),
});

export type ServerEnv = z.infer<typeof serverSchema>;

let cached: ServerEnv | null = null;

export function env(): ServerEnv {
  if (cached) return cached;
  const raw = Object.fromEntries(
    Object.entries(process.env).map(([k, v]) => [k, v === "" ? undefined : v]),
  );
  const parsed = serverSchema.safeParse(raw);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Variables de entorno no válidas: ${issues}`);
  }
  cached = parsed.data;
  return cached;
}

/** Devuelve una variable obligatoria o lanza un error explícito. */
export function requireEnv<K extends keyof ServerEnv>(key: K): NonNullable<ServerEnv[K]> {
  const value = env()[key];
  if (value === undefined || value === null || value === "") {
    throw new Error(`Falta la variable de entorno ${String(key)} (ver .env.example).`);
  }
  return value as NonNullable<ServerEnv[K]>;
}
