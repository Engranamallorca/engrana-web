import "server-only";
import { cache } from "react";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import type { ModuleKey } from "@/config/modules";
import { getProfile, requireAal, requireUser } from "@/lib/auth";
import { getEntitlements, type Entitlements } from "@/lib/entitlements";
import { createClient } from "@/lib/supabase/server";
import { getSupportSession } from "@/lib/support-mode";
import type { Database } from "@/lib/supabase/database.types";

export type MemberRole = Database["public"]["Enums"]["member_role"];

export interface OrgContext {
  org: {
    id: string;
    name: string;
    slug: string;
    country: string;
    vat_id: string | null;
    timezone: string;
    locale: string;
    status: Database["public"]["Enums"]["org_status"];
    grace_until: string | null;
    stripe_customer_id: string | null;
    stripe_subscription_id: string | null;
  };
  userId: string;
  role: MemberRole | null;
  isSuperadmin: boolean;
  /** Superadmin en modo soporte: solo lectura. */
  supportMode: boolean;
  entitlements: Entitlements;
  canManage: boolean;
}

/**
 * Contexto de la organización de la URL. Garantiza en servidor que el
 * usuario es miembro (o superadmin en modo soporte). Si no, 404.
 */
export const getOrgContext = cache(async (slug: string): Promise<OrgContext> => {
  const user = await requireUser(`/${slug}`);
  await requireAal(`/${slug}`);
  const supabase = await createClient();

  const { data: org } = await supabase
    .from("organizations")
    .select(
      "id, name, slug, country, vat_id, timezone, locale, status, grace_until, stripe_customer_id, stripe_subscription_id",
    )
    .eq("slug", slug)
    .maybeSingle();
  if (!org) notFound();

  const [{ data: membership }, profile, support] = await Promise.all([
    supabase
      .from("memberships")
      .select("role")
      .eq("organization_id", org.id)
      .eq("user_id", user.id)
      .maybeSingle(),
    getProfile(),
    getSupportSession(),
  ]);

  const isSuperadmin = profile?.is_superadmin ?? false;
  const supportMode =
    !membership && isSuperadmin && support?.orgId === org.id && support.userId === user.id;
  if (!membership && !supportMode) notFound();

  const entitlements = await getEntitlements(org.id);
  if (!entitlements) notFound();

  const role = membership?.role ?? null;
  return {
    org,
    userId: user.id,
    role,
    isSuperadmin,
    supportMode,
    entitlements,
    canManage: !supportMode && (role === "owner" || role === "admin"),
  };
});

/** Páginas de la app (no facturación): si la cuenta está bloqueada, a facturación. */
export async function requireUsableOrg(slug: string): Promise<OrgContext> {
  const ctx = await getOrgContext(slug);
  if (!ctx.entitlements.canUseApp) {
    redirect({ href: `/${slug}/billing`, locale: await getLocale() });
  }
  return ctx;
}

/** Páginas de un módulo: sin contratar → "Activar módulo". */
export async function requireModule(slug: string, key: ModuleKey): Promise<OrgContext> {
  const ctx = await requireUsableOrg(slug);
  if (!ctx.entitlements.modules[key].enabled) {
    redirect({ href: `/${slug}/activate/${key}`, locale: await getLocale() });
  }
  return ctx;
}

/** Para Server Actions que escriben: nunca en modo soporte ni con la cuenta bloqueada. */
export async function requireWritableOrg(slug: string, roles?: MemberRole[]): Promise<OrgContext> {
  const ctx = await getOrgContext(slug);
  if (ctx.supportMode) throw new ActionError("errors.readOnly");
  if (!ctx.entitlements.canUseApp) throw new ActionError("errors.locked");
  if (roles && (!ctx.role || !roles.includes(ctx.role))) throw new ActionError("errors.forbidden");
  return ctx;
}

/** Error de acción con clave de i18n para mostrar al usuario. */
export class ActionError extends Error {
  constructor(public readonly key: string) {
    super(key);
  }
}
