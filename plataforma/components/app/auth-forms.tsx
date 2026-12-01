"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { FormError, useFieldError } from "@/components/app/form-error";
import {
  requestPasswordReset,
  sendMagicLink,
  signInWithOAuth,
  signInWithPassword,
  signUp,
  updatePassword,
  verifyMfa,
} from "@/lib/actions/auth";
type R = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> } | null;

export function LoginForm({
  next,
  google,
  microsoft,
  initialError,
}: {
  next?: string;
  google: boolean;
  microsoft: boolean;
  initialError?: string;
}) {
  const t = useTranslations();
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [pwState, pwAction, pwPending] = useActionState<R, FormData>(signInWithPassword, null);
  const [mlState, mlAction, mlPending] = useActionState<R, FormData>(sendMagicLink, null);
  const fe = useFieldError();
  const error = mode === "password" ? pwState : mlState;

  return (
    <div className="grid gap-5">
      <div className="grid gap-1">
        <h1 className="text-lg font-semibold">{t("auth.login.title")}</h1>
        <p className="text-muted-foreground text-[13px]">{t("auth.login.subtitle")}</p>
      </div>

      {initialError ? <Alert variant="destructive">{t("errors.linkInvalid")}</Alert> : null}
      {error && !error.ok ? <FormError error={error.error} /> : null}

      {mode === "password" ? (
        <form action={pwAction} className="grid gap-3">
          <input type="hidden" name="next" value={next ?? ""} />
          <Field
            label={t("fields.email")}
            htmlFor="email"
            error={!pwState?.ok ? fe(pwState?.fieldErrors, "email") : undefined}
          >
            <Input id="email" name="email" type="email" autoComplete="email" required autoFocus />
          </Field>
          <Field label={t("fields.password")} htmlFor="password">
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </Field>
          <div className="flex justify-end">
            <Link href="/forgot-password" className="text-primary text-xs hover:underline">
              {t("auth.login.forgot")}
            </Link>
          </div>
          <Button type="submit" disabled={pwPending}>
            {t("auth.login.submit")}
          </Button>
        </form>
      ) : mlState?.ok ? (
        <Alert variant="success">{t("auth.magic.sent")}</Alert>
      ) : (
        <form action={mlAction} className="grid gap-3">
          <input type="hidden" name="next" value={next ?? ""} />
          <Field label={t("fields.email")} htmlFor="ml-email">
            <Input
              id="ml-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              autoFocus
            />
          </Field>
          <Button type="submit" disabled={mlPending}>
            {t("auth.magic.submit")}
          </Button>
        </form>
      )}

      <Button
        type="button"
        variant="link"
        className="justify-self-center text-xs"
        onClick={() => setMode(mode === "password" ? "magic" : "password")}
      >
        {mode === "password" ? t("auth.magic.toggle") : t("auth.login.usePassword")}
      </Button>

      {google || microsoft ? (
        <div className="grid gap-2">
          <div className="text-muted-foreground flex items-center gap-3 text-xs">
            <span className="bg-border h-px flex-1" />
            {t("auth.or")}
            <span className="bg-border h-px flex-1" />
          </div>
          {google ? (
            <Button variant="outline" type="button" onClick={() => signInWithOAuth("google", next)}>
              {t("auth.oauth.google")}
            </Button>
          ) : null}
          {microsoft ? (
            <Button variant="outline" type="button" onClick={() => signInWithOAuth("azure", next)}>
              {t("auth.oauth.microsoft")}
            </Button>
          ) : null}
        </div>
      ) : null}

      <p className="text-muted-foreground text-center text-[13px]">
        {t("auth.login.noAccount")}{" "}
        <Link
          href={next ? `/signup?next=${encodeURIComponent(next)}` : "/signup"}
          className="text-primary hover:underline"
        >
          {t("auth.signup.link")}
        </Link>
      </p>
    </div>
  );
}

export function SignupForm({ next, email }: { next?: string; email?: string }) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<R, FormData>(signUp, null);
  const fe = useFieldError();
  const fieldErrors = state && !state.ok ? state.fieldErrors : undefined;

  if (state?.ok) {
    return (
      <div className="grid gap-3">
        <h1 className="text-lg font-semibold">{t("auth.signup.checkEmailTitle")}</h1>
        <p className="text-muted-foreground text-[13px]">{t("auth.signup.checkEmail")}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-1">
        <h1 className="text-lg font-semibold">{t("auth.signup.title")}</h1>
        <p className="text-muted-foreground text-[13px]">{t("auth.signup.subtitle")}</p>
      </div>
      {state && !state.ok && state.error !== "errors.validation" ? (
        <FormError error={state.error} />
      ) : null}
      <form action={action} className="grid gap-3">
        <input type="hidden" name="next" value={next ?? ""} />
        <Field
          label={t("fields.fullName")}
          htmlFor="full_name"
          error={fe(fieldErrors, "full_name")}
        >
          <Input id="full_name" name="full_name" autoComplete="name" required autoFocus />
        </Field>
        <Field label={t("fields.email")} htmlFor="email" error={fe(fieldErrors, "email")}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={email}
            required
          />
        </Field>
        <Field
          label={t("fields.password")}
          htmlFor="password"
          hint={t("auth.passwordHint")}
          error={fe(fieldErrors, "password")}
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
        <label className="text-muted-foreground flex items-start gap-2 text-[13px]">
          <input type="checkbox" name="terms" className="mt-0.5" required />
          {/* TODO(jaume): enlazar condiciones de uso y política de privacidad definitivas. */}
          <span>{t("auth.signup.terms")}</span>
        </label>
        {fe(fieldErrors, "terms") ? (
          <p className="text-destructive text-xs">{fe(fieldErrors, "terms")}</p>
        ) : null}
        <Button type="submit" disabled={pending}>
          {t("auth.signup.submit")}
        </Button>
      </form>
      <p className="text-muted-foreground text-center text-[13px]">
        {t("auth.signup.haveAccount")}{" "}
        <Link
          href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
          className="text-primary hover:underline"
        >
          {t("auth.login.link")}
        </Link>
      </p>
    </div>
  );
}

export function ForgotPasswordForm() {
  const t = useTranslations();
  const [state, action, pending] = useActionState<R, FormData>(requestPasswordReset, null);
  return (
    <div className="grid gap-5">
      <div className="grid gap-1">
        <h1 className="text-lg font-semibold">{t("auth.forgot.title")}</h1>
        <p className="text-muted-foreground text-[13px]">{t("auth.forgot.subtitle")}</p>
      </div>
      {state?.ok ? (
        <Alert variant="success">{t("auth.forgot.sent")}</Alert>
      ) : (
        <form action={action} className="grid gap-3">
          {state && !state.ok ? <FormError error={state.error} /> : null}
          <Field label={t("fields.email")} htmlFor="email">
            <Input id="email" name="email" type="email" autoComplete="email" required autoFocus />
          </Field>
          <Button type="submit" disabled={pending}>
            {t("auth.forgot.submit")}
          </Button>
        </form>
      )}
      <Link href="/login" className="text-primary justify-self-center text-[13px] hover:underline">
        {t("auth.backToLogin")}
      </Link>
    </div>
  );
}

export function ResetPasswordForm() {
  const t = useTranslations();
  const [state, action, pending] = useActionState<R, FormData>(updatePassword, null);
  const fe = useFieldError();
  return (
    <div className="grid gap-5">
      <h1 className="text-lg font-semibold">{t("auth.reset.title")}</h1>
      {state?.ok ? (
        <>
          <Alert variant="success">{t("auth.reset.done")}</Alert>
          <Link href="/" className="text-primary text-[13px] hover:underline">
            {t("auth.reset.continue")}
          </Link>
        </>
      ) : (
        <form action={action} className="grid gap-3">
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
          <Button type="submit" disabled={pending}>
            {t("auth.reset.submit")}
          </Button>
        </form>
      )}
    </div>
  );
}

export function MfaForm({ next }: { next?: string }) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<R, FormData>(verifyMfa, null);
  return (
    <div className="grid gap-5">
      <div className="grid gap-1">
        <h1 className="text-lg font-semibold">{t("auth.mfa.title")}</h1>
        <p className="text-muted-foreground text-[13px]">{t("auth.mfa.subtitle")}</p>
      </div>
      {state && !state.ok ? (
        <FormError
          error={state.error === "errors.validation" ? "errors.invalidCode" : state.error}
        />
      ) : null}
      <form action={action} className="grid gap-3">
        <input type="hidden" name="next" value={next ?? ""} />
        <Field label={t("fields.code")} htmlFor="code">
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9 ]{6,7}"
            required
            autoFocus
            className="tabular tracking-widest"
          />
        </Field>
        <Button type="submit" disabled={pending}>
          {t("auth.mfa.submit")}
        </Button>
      </form>
    </div>
  );
}
