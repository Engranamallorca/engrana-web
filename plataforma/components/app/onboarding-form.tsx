"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { FormError, useFieldError } from "@/components/app/form-error";
import { createOrganization } from "@/lib/actions/org";
import type { ActionResult } from "@/lib/actions";

export function OnboardingForm({
  countries,
  timezones,
}: {
  countries: Array<{ code: string; name: string }>;
  timezones: string[];
}) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    createOrganization,
    null,
  );
  const fe = useFieldError();
  const fieldErrors = state && !state.ok ? state.fieldErrors : undefined;
  const guessTz =
    typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "Europe/Madrid";

  return (
    <form action={action} className="grid gap-3">
      {state && !state.ok && state.error !== "errors.validation" ? (
        <FormError error={state.error} />
      ) : null}
      <Field label={t("fields.companyName")} htmlFor="name" error={fe(fieldErrors, "name")}>
        <Input id="name" name="name" required minLength={2} maxLength={120} autoFocus />
      </Field>
      <Field label={t("fields.country")} htmlFor="country" error={fe(fieldErrors, "country")}>
        <NativeSelect id="country" name="country" defaultValue="ES">
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field label={t("fields.vatIdOptional")} htmlFor="vat_id" hint={t("onboarding.vatHint")}>
        <Input id="vat_id" name="vat_id" maxLength={32} />
      </Field>
      <Field label={t("fields.timezone")} htmlFor="timezone">
        <NativeSelect
          id="timezone"
          name="timezone"
          defaultValue={timezones.includes(guessTz) ? guessTz : "Europe/Madrid"}
        >
          {timezones.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Button type="submit" disabled={pending} className="mt-2">
        {t("onboarding.submit")}
      </Button>
    </form>
  );
}
