"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getLocale, getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth";
import { dbError, runAction, type ActionResult } from "@/lib/actions";
import { ActionError, requireWritableOrg } from "@/lib/org-context";
import { slugify } from "@/lib/slug";
import { sendTransactionalEmail } from "@/lib/mail";
import { env } from "@/lib/env";

const countrySchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z]{2}$/);
const timezoneSchema = z.string().refine((tz) => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
});

export async function createOrganization(_: unknown, formData: FormData): Promise<ActionResult> {
  const locale = await getLocale();
  let slug = "";
  const result = await runAction(async () => {
    await requireUser("/onboarding");
    const input = z
      .object({
        name: z.string().trim().min(2).max(120),
        country: countrySchema,
        vat_id: z.string().trim().max(32).optional(),
        timezone: timezoneSchema.default("Europe/Madrid"),
      })
      .parse({
        name: formData.get("name"),
        country: formData.get("country"),
        vat_id: (formData.get("vat_id") as string) || undefined,
        timezone: formData.get("timezone") || undefined,
      });

    const supabase = await createClient();
    const base = slugify(input.name);
    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate =
        attempt === 0 ? base : `${base.slice(0, 40)}-${Math.random().toString(36).slice(2, 6)}`;
      const { data, error } = await supabase.rpc("create_organization", {
        p_name: input.name,
        p_slug: candidate,
        p_country: input.country,
        p_vat_id: input.vat_id,
        p_timezone: input.timezone,
        p_locale: locale,
      });
      if (!error && data) {
        slug = data.slug;
        return;
      }
      if (error && error.code === "23505" && error.message.includes("slug")) continue;
      if (error?.message.includes("slug_reserved")) continue;
      dbError(error);
    }
    throw new ActionError("errors.slugTaken");
  });
  if (result.ok) redirect({ href: `/${slug}`, locale });
  return result;
}

export async function updateOrganization(
  slug: string,
  _: unknown,
  formData: FormData,
): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin"]);
    const input = z
      .object({
        name: z.string().trim().min(2).max(120),
        country: countrySchema,
        vat_id: z.string().trim().max(32).nullable(),
        timezone: timezoneSchema,
        locale: z.enum(["es", "en", "ca", "fr", "de", "it", "pt"]),
      })
      .parse({
        name: formData.get("name"),
        country: formData.get("country"),
        vat_id: (formData.get("vat_id") as string) || null,
        timezone: formData.get("timezone"),
        locale: formData.get("locale"),
      });
    const supabase = await createClient();
    const { error } = await supabase.from("organizations").update(input).eq("id", ctx.org.id);
    dbError(error);
    revalidatePath(`/[locale]/${slug}`, "layout");
  });
}

const roleSchema = z.enum(["admin", "sales", "manager"]);

export async function inviteMember(
  slug: string,
  _: unknown,
  formData: FormData,
): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin"]);
    const input = z
      .object({ email: z.email().transform((v) => v.trim().toLowerCase()), role: roleSchema })
      .parse({ email: formData.get("email"), role: formData.get("role") });

    // Asientos: aviso claro antes de que la BD lo rechace.
    if (ctx.entitlements.seats.available <= 0) throw new ActionError("errors.seatLimit");

    const supabase = await createClient();
    const { data: existing } = await supabase
      .from("memberships")
      .select("user_id, profiles(email)")
      .eq("organization_id", ctx.org.id);
    if ((existing ?? []).some((m) => m.profiles?.email === input.email)) {
      throw new ActionError("errors.alreadyMember");
    }

    const { data: inv, error } = await supabase
      .from("invitations")
      .insert({
        organization_id: ctx.org.id,
        email: input.email,
        role: input.role,
        invited_by: ctx.userId,
      })
      .select("token")
      .single();
    dbError(error);

    const locale = await getLocale();
    const t = await getTranslations({ locale });
    const url = `${env().APP_URL.replace(/\/$/, "")}/${locale}/invite/${inv!.token}`;
    await sendTransactionalEmail({
      to: input.email,
      subject: t("email.invite.subject", { org: ctx.org.name }),
      text: t("email.invite.body", { org: ctx.org.name, url }),
      tag: "invitation",
    });
    revalidatePath(`/[locale]/${slug}/settings/members`, "page");
  });
}

export async function revokeInvitation(slug: string, invitationId: string): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin"]);
    const supabase = await createClient();
    const { error } = await supabase
      .from("invitations")
      .delete()
      .eq("id", invitationId)
      .eq("organization_id", ctx.org.id);
    dbError(error);
    revalidatePath(`/[locale]/${slug}/settings/members`, "page");
  });
}

export async function changeMemberRole(
  slug: string,
  membershipId: string,
  role: string,
): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin"]);
    const parsed = z.enum(["owner", "admin", "sales", "manager"]).parse(role);
    if (parsed === "owner" && ctx.role !== "owner") throw new ActionError("errors.forbidden");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("memberships")
      .update({ role: parsed })
      .eq("id", membershipId)
      .eq("organization_id", ctx.org.id)
      .select("id");
    dbError(error);
    if (!data?.length) throw new ActionError("errors.forbidden");
    revalidatePath(`/[locale]/${slug}/settings/members`, "page");
  });
}

export async function removeMember(slug: string, membershipId: string): Promise<ActionResult> {
  return runAction(async () => {
    const ctx = await requireWritableOrg(slug, ["owner", "admin"]);
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("memberships")
      .delete()
      .eq("id", membershipId)
      .eq("organization_id", ctx.org.id)
      .select("id");
    dbError(error);
    if (!data?.length) throw new ActionError("errors.forbidden");
    revalidatePath(`/[locale]/${slug}/settings/members`, "page");
  });
}

export async function acceptInvitation(token: string): Promise<ActionResult> {
  const locale = await getLocale();
  let slug = "";
  const result = await runAction(async () => {
    await requireUser(`/invite/${token}`);
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("accept_invitation", { p_token: token });
    dbError(error);
    slug = data!.slug;
  });
  if (result.ok) redirect({ href: `/${slug}`, locale });
  return result;
}
