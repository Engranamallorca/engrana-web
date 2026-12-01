import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";

/**
 * Enlaces de los emails de Supabase con token_hash (confirmar alta,
 * enlace mágico, recuperar contraseña, cambio de email). Ver README.
 */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const next = safeNext(url.searchParams.get("next"), "/");
  if (tokenHash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      // En recuperación de contraseña, siempre a la pantalla de nueva contraseña.
      const target =
        type === "recovery" && !next.endsWith("/reset-password") ? "/es/reset-password" : next;
      return NextResponse.redirect(new URL(target, url.origin));
    }
  }
  return NextResponse.redirect(new URL("/es/login?error=link_invalid", url.origin));
}
