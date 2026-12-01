import "server-only";
import { cache } from "react";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";

export const getUser = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
});

export const getProfile = cache(async () => {
  const user = await getUser();
  if (!user) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, email, full_name, locale, is_superadmin")
    .eq("id", user.id)
    .maybeSingle();
  return data;
});

/** Usuario obligatorio; si no hay sesión, al login (volviendo a `next`). */
export async function requireUser(next?: string) {
  const user = await getUser();
  if (!user) {
    const locale = await getLocale();
    redirect({ href: next ? `/login?next=${encodeURIComponent(next)}` : "/login", locale });
  }
  return user!;
}

/** Nivel de autenticación: si el usuario tiene 2FA y no lo ha verificado, a /login/mfa. */
export async function requireAal(next?: string) {
  const supabase = await createClient();
  const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (data && data.nextLevel === "aal2" && data.currentLevel !== "aal2") {
    const locale = await getLocale();
    redirect({ href: `/login/mfa${next ? `?next=${encodeURIComponent(next)}` : ""}`, locale });
  }
}

export async function requireSuperadmin() {
  await requireUser("/admin");
  await requireAal("/admin");
  const profile = await getProfile();
  if (!profile?.is_superadmin) {
    const locale = await getLocale();
    redirect({ href: "/", locale });
  }
  return profile!;
}

/** Organizaciones del usuario (para el selector). */
export const getMyOrganizations = cache(async () => {
  const user = await getUser();
  if (!user) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("memberships")
    .select("role, organizations!inner(id, name, slug, status)")
    .eq("user_id", user.id)
    .order("created_at");
  return (data ?? []).map((m) => ({ role: m.role, ...m.organizations }));
});

/** Solo permite redirecciones internas (evita open redirects). */
export function safeNext(next: string | null | undefined, fallback = "/"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\"))
    return fallback;
  return next;
}
