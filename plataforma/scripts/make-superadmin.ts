/**
 * Marca como superadmin al usuario de SUPERADMIN_EMAIL (debe haberse registrado antes).
 * Uso: pnpm superadmin   (lee .env.local)
 */
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";

config({ path: ".env.local" });
config();

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const email = (process.argv[2] ?? process.env.SUPERADMIN_EMAIL ?? "").toLowerCase();
  if (!url || !key || !email)
    throw new Error(
      "Faltan NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY o SUPERADMIN_EMAIL.",
    );
  const db = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await db
    .from("profiles")
    .update({ is_superadmin: true })
    .eq("email", email)
    .select("id");
  if (error) throw error;
  if (!data?.length)
    throw new Error(
      `No existe ningún usuario con el email ${email}. Regístrate primero en /signup.`,
    );
  console.log(`${email} ahora es superadmin.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
