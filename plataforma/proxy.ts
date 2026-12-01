import createIntlMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { routing } from "@/i18n/routing";

const intl = createIntlMiddleware(routing);

/**
 * 1. Idioma (next-intl): /ruta → /es/ruta.
 * 2. Refresca la sesión de Supabase en cada petición (cookies).
 * La autorización real se hace en los layouts/acciones de servidor y en RLS.
 */
export async function proxy(request: NextRequest) {
  const response = intl(request);

  // Si next-intl redirige (falta el prefijo de idioma), no hace falta más.
  if (response.headers.get("location")) return response;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );
  // Valida el JWT y refresca si hace falta. No poner lógica entre createServerClient y esta llamada.
  await supabase.auth.getClaims();

  return response;
}

export const config = {
  // Todo salvo API, estáticos de Next, PWA y archivos con extensión.
  matcher: ["/((?!api|_next|_vercel|sw\\.js|manifest\\.webmanifest|.*\\..*).*)"],
};
