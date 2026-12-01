"use client";

import { useActionState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { FormError, useFieldError } from "@/components/app/form-error";
import { useToast } from "@/components/ui/toast";
import { updateOrganization } from "@/lib/actions/org";
import type { ActionResult } from "@/lib/actions";

export function OrgSettingsForm({
  slug,
  org,
  countries,
  timezones,
  disabled,
}: {
  slug: string;
  org: { name: string; country: string; vat_id: string | null; timezone: string; locale: string };
  countries: Array<{ code: string; name: string }>;
  timezones: string[];
  disabled: boolean;
}) {
  const t = useTranslations();
  const toast = useToast();
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    updateOrganization.bind(null, slug),
    null,
  );
  const fe = useFieldError();
  const errs = state && !state.ok ? state.fieldErrors : undefined;
  useEffect(() => {
    if (state?.ok) toast(t("common.saved"), "success");
  }, [state, t, toast]);

  return (
    <form action={action} className="grid max-w-lg gap-3">
      {state && !state.ok && state.error !== "errors.validation" ? (
        <FormError error={state.error} />
      ) : null}
      <fieldset disabled={disabled} className="grid gap-3">
        <Field label={t("fields.companyName")} htmlFor="o-name" error={fe(errs, "name")}>
          <Input id="o-name" name="name" defaultValue={org.name} required />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t("fields.country")} htmlFor="o-country">
            <NativeSelect id="o-country" name="country" defaultValue={org.country}>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label={t("fields.vatIdOptional")} htmlFor="o-vat">
            <Input id="o-vat" name="vat_id" defaultValue={org.vat_id ?? ""} />
          </Field>
          <Field label={t("fields.timezone")} htmlFor="o-tz">
            <NativeSelect id="o-tz" name="timezone" defaultValue={org.timezone}>
              {timezones.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field
            label={t("settings.orgLanguage")}
            htmlFor="o-locale"
            hint={t("settings.orgLanguageHint")}
          >
            <NativeSelect id="o-locale" name="locale" defaultValue={org.locale}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </NativeSelect>
          </Field>
        </div>
      </fieldset>
      {!disabled ? (
        <div>
          <Button type="submit" disabled={pending}>
            {t("common.save")}
          </Button>
        </div>
      ) : null}
    </form>
  );
}
