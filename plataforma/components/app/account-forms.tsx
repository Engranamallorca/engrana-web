"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { FormError, useFieldError } from "@/components/app/form-error";
import { updateProfile } from "@/lib/actions/account";
import { updatePassword } from "@/lib/actions/auth";
import { createClient } from "@/lib/supabase/client";
import type { ActionResult } from "@/lib/actions";
import { useToast } from "@/components/ui/toast";

export function ProfileForm({
  fullName,
  locale,
  email,
}: {
  fullName: string;
  locale: string;
  email: string;
}) {
  const t = useTranslations();
  const router = useRouter();
  const toast = useToast();
  const [state, action, pending] = useActionState<
    ActionResult<{ locale: string }> | null,
    FormData
  >(updateProfile, null);
  const fe = useFieldError();

  useEffect(() => {
    if (state?.ok) {
      toast(t("common.saved"), "success");
      if (state.data.locale !== locale) router.replace("/account", { locale: state.data.locale });
    }
  }, [state, locale, router, t, toast]);

  return (
    <form action={action} className="grid max-w-md gap-3">
      {state && !state.ok && state.error !== "errors.validation" ? (
        <FormError error={state.error} />
      ) : null}
      <Field label={t("fields.email")} htmlFor="email">
        <Input id="email" value={email} disabled readOnly />
      </Field>
      <Field
        label={t("fields.fullName")}
        htmlFor="full_name"
        error={state && !state.ok ? fe(state.fieldErrors, "full_name") : undefined}
      >
        <Input id="full_name" name="full_name" defaultValue={fullName} required />
      </Field>
      <Field label={t("fields.language")} htmlFor="locale">
        <NativeSelect id="locale" name="locale" defaultValue={locale}>
          <option value="es">Español</option>
          <option value="en">English</option>
        </NativeSelect>
      </Field>
      <div>
        <Button type="submit" disabled={pending}>
          {t("common.save")}
        </Button>
      </div>
    </form>
  );
}

export function ChangePasswordForm() {
  const t = useTranslations();
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    updatePassword,
    null,
  );
  const fe = useFieldError();
  return (
    <form action={action} className="grid max-w-md gap-3">
      {state?.ok ? <Alert variant="success">{t("auth.reset.done")}</Alert> : null}
      {state && !state.ok && state.error !== "errors.validation" ? (
        <FormError error={state.error} />
      ) : null}
      <Field
        label={t("fields.newPassword")}
        htmlFor="password"
        hint={t("auth.passwordHint")}
        error={state && !state.ok ? fe(state.fieldErrors, "password") : undefined}
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={10}
          required
        />
      </Field>
      <Field label={t("fields.confirmPassword")} htmlFor="password_confirm">
        <Input
          id="password_confirm"
          name="password_confirm"
          type="password"
          autoComplete="new-password"
          required
        />
      </Field>
      <div>
        <Button type="submit" variant="outline" disabled={pending}>
          {t("account.changePassword")}
        </Button>
      </div>
    </form>
  );
}

type Factor = { id: string; status: string; friendly_name?: string | null };

/** 2FA con app de autenticación (TOTP) gestionado con Supabase Auth MFA. */
export function TwoFactorSettings() {
  const t = useTranslations();
  const toast = useToast();
  const [factors, setFactors] = useState<Factor[] | null>(null);
  const [enrolling, setEnrolling] = useState<{ id: string; qr: string; secret: string } | null>(
    null,
  );
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const [reloadKey, setReloadKey] = useState(0);
  const load = () => setReloadKey((k) => k + 1);
  useEffect(() => {
    let active = true;
    createClient()
      .auth.mfa.listFactors()
      .then(({ data }) => {
        if (active) setFactors((data?.totp ?? []) as Factor[]);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const verified = factors?.find((f) => f.status === "verified");

  if (factors === null)
    return <p className="text-muted-foreground text-[13px]">{t("common.loading")}</p>;

  if (verified) {
    return (
      <div className="flex items-center gap-3">
        <Badge variant="success">{t("account.twoFactor.enabled")}</Badge>
        <Button
          variant="outline"
          size="sm"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const supabase = createClient();
              const { error: e } = await supabase.auth.mfa.unenroll({ factorId: verified.id });
              if (e) setError("errors.mfaUnenroll");
              else toast(t("account.twoFactor.disabledToast"));
              load();
            })
          }
        >
          {t("account.twoFactor.disable")}
        </Button>
        <FormError error={error} />
      </div>
    );
  }

  if (enrolling) {
    return (
      <div className="grid max-w-md gap-3">
        <p className="text-muted-foreground text-[13px]">{t("account.twoFactor.scan")}</p>
        {/* El QR lo genera Supabase como SVG (data URI). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={enrolling.qr}
          alt={t("account.twoFactor.qrAlt")}
          className="size-40 rounded-md border bg-white p-2"
        />
        <p className="text-muted-foreground text-xs">
          {t("account.twoFactor.secret")}:{" "}
          <code className="tabular select-all">{enrolling.secret}</code>
        </p>
        <FormError error={error} />
        <Field label={t("fields.code")} htmlFor="totp">
          <Input
            id="totp"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="tabular tracking-widest"
          />
        </Field>
        <div className="flex gap-2">
          <Button
            disabled={pending || code.replace(/\s/g, "").length !== 6}
            onClick={() =>
              start(async () => {
                const supabase = createClient();
                const { error: e } = await supabase.auth.mfa.challengeAndVerify({
                  factorId: enrolling.id,
                  code: code.replace(/\s/g, ""),
                });
                if (e) return setError("errors.invalidCode");
                setEnrolling(null);
                setCode("");
                toast(t("account.twoFactor.enabledToast"), "success");
                load();
              })
            }
          >
            {t("account.twoFactor.verify")}
          </Button>
          <Button
            variant="ghost"
            onClick={() =>
              start(async () => {
                await createClient().auth.mfa.unenroll({ factorId: enrolling.id });
                setEnrolling(null);
              })
            }
          >
            {t("common.cancel")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-2">
      <FormError error={error} />
      <div>
        <Button
          variant="outline"
          disabled={pending}
          onClick={() =>
            start(async () => {
              setError(null);
              const supabase = createClient();
              // Limpia factores sin verificar de intentos anteriores.
              for (const f of factors.filter((x) => x.status !== "verified")) {
                await supabase.auth.mfa.unenroll({ factorId: f.id });
              }
              const { data, error: e } = await supabase.auth.mfa.enroll({
                factorType: "totp",
                friendlyName: "Engrana",
              });
              if (e || !data) return setError("errors.mfaEnroll");
              setEnrolling({ id: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
            })
          }
        >
          {t("account.twoFactor.enable")}
        </Button>
      </div>
    </div>
  );
}
