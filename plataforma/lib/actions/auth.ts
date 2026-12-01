"use server";

import { headers } from "next/headers";
import { redirect as externalRedirect } from "next/navigation";
import { z } from "zod";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { env } from "@/lib/env";
import { safeNext } from "@/lib/auth";
import { ActionError } from "@/lib/org-context";
import { runAction, type ActionResult } from "@/lib/actions";

async function origin(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return host ? `${proto}://${host}` : env().APP_URL;
}

const emailSchema = z
  .email()
  .max(254)
  .transform((v) => v.trim().toLowerCase());
const passwordSchema = z.string().min(10).max(128);

function authError(message: string): never {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) throw new ActionError("errors.invalidCredentials");
  if (m.includes("email not confirmed")) throw new ActionError("errors.emailNotConfirmed");
  if (m.includes("already registered") || m.includes("already been registered"))
    throw new ActionError("errors.emailTaken");
  if (m.includes("rate limit") || m.includes("security purposes"))
    throw new ActionError("errors.rateLimited");
  if (m.includes("weak") || m.includes("password should"))
    throw new ActionError("errors.weakPassword");
  throw new ActionError("errors.unexpected");
}

export async function signInWithPassword(_: unknown, formData: FormData): Promise<ActionResult> {
  const next = safeNext(formData.get("next") as string | null, "/");
  const result = await runAction(async () => {
    const input = z
      .object({ email: emailSchema, password: z.string().min(1) })
      .parse({ email: formData.get("email"), password: formData.get("password") });
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(input);
    if (error) authError(error.message);
  });
  if (result.ok) redirect({ href: next, locale: await getLocale() });
  return result;
}

export async function signUp(
  _: unknown,
  formData: FormData,
): Promise<ActionResult<{ needsConfirmation: boolean }>> {
  const locale = await getLocale();
  const next = safeNext(formData.get("next") as string | null, `/${locale}/onboarding`);
  const result = await runAction(async () => {
    const input = z
      .object({
        full_name: z.string().trim().min(2).max(120),
        email: emailSchema,
        password: passwordSchema,
        terms: z.literal("on", { message: "terms" }),
      })
      .parse({
        full_name: formData.get("full_name"),
        email: formData.get("email"),
        password: formData.get("password"),
        terms: formData.get("terms"),
      });
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: { full_name: input.full_name, locale },
        emailRedirectTo: `${await origin()}/api/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) authError(error.message);
    return { needsConfirmation: !data.session };
  });
  if (result.ok && !result.data.needsConfirmation) redirect({ href: "/onboarding", locale });
  return result;
}

export async function sendMagicLink(_: unknown, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const email = emailSchema.parse(formData.get("email"));
    const next = safeNext(formData.get("next") as string | null, "/");
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${await origin()}/api/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    // No revelamos si el email existe.
    if (error && !error.message.toLowerCase().includes("signups not allowed"))
      authError(error.message);
  });
}

export async function signInWithOAuth(provider: "google" | "azure", nextPath?: string) {
  const e = env();
  if (
    (provider === "google" && !e.AUTH_GOOGLE_ENABLED) ||
    (provider === "azure" && !e.AUTH_MICROSOFT_ENABLED)
  ) {
    throw new Error("provider_disabled");
  }
  const next = safeNext(nextPath, "/");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${await origin()}/api/auth/callback?next=${encodeURIComponent(next)}`,
      scopes: provider === "azure" ? "email" : undefined,
    },
  });
  if (error || !data.url) redirect({ href: "/login?error=oauth", locale: await getLocale() });
  externalRedirect(data.url!);
}

export async function requestPasswordReset(_: unknown, formData: FormData): Promise<ActionResult> {
  const locale = await getLocale();
  return runAction(async () => {
    const email = emailSchema.parse(formData.get("email"));
    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${await origin()}/api/auth/callback?next=${encodeURIComponent(`/${locale}/reset-password`)}`,
    });
    if (error && error.message.toLowerCase().includes("rate")) authError(error.message);
  });
}

export async function updatePassword(_: unknown, formData: FormData): Promise<ActionResult> {
  const result = await runAction(async () => {
    const password = passwordSchema.parse(formData.get("password"));
    if (password !== formData.get("password_confirm"))
      throw new ActionError("errors.passwordMismatch");
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw new ActionError("errors.sessionExpired");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) authError(error.message);
  });
  return result;
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect({ href: "/login", locale: await getLocale() });
}

/** Verifica el segundo factor (TOTP) tras el login. */
export async function verifyMfa(_: unknown, formData: FormData): Promise<ActionResult> {
  const next = safeNext(formData.get("next") as string | null, "/");
  const result = await runAction(async () => {
    const code = z
      .string()
      .regex(/^\d{6}$/)
      .parse(String(formData.get("code") ?? "").replace(/\s/g, ""));
    const supabase = await createClient();
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const factor = factors?.totp.find((f) => f.status === "verified");
    if (!factor) throw new ActionError("errors.unexpected");
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: factor.id, code });
    if (error) throw new ActionError("errors.invalidCode");
  });
  if (result.ok) redirect({ href: next, locale: await getLocale() });
  return result;
}
