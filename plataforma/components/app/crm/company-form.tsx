"use client";

import { useActionState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { FormError, useFieldError } from "@/components/app/form-error";
import { saveCompany } from "@/lib/actions/crm";
import { CONSENT_BASES } from "@/lib/schemas/crm";
import type { ActionResult } from "@/lib/actions";
import type { CompanyRow } from "./types";

export function CompanyForm({
  slug,
  company,
  defaultCountry,
  disabled,
  onSaved,
  onCancel,
}: {
  slug: string;
  company: CompanyRow | null;
  defaultCountry: string;
  disabled?: boolean;
  onSaved: (id: string) => void;
  onCancel?: () => void;
}) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<ActionResult<{ id: string }> | null, FormData>(
    saveCompany.bind(null, slug, company?.id ?? null),
    null,
  );
  const fe = useFieldError();
  const errs = state && !state.ok ? state.fieldErrors : undefined;

  useEffect(() => {
    if (state?.ok) onSaved(state.data.id);
  }, [state, onSaved]);

  return (
    <form action={action} className="grid gap-3">
      {state && !state.ok && state.error !== "errors.validation" ? (
        <FormError error={state.error} />
      ) : null}
      <fieldset disabled={disabled} className="grid gap-3">
        <Field label={t("fields.companyName")} htmlFor="c-name" error={fe(errs, "name")}>
          <Input
            id="c-name"
            name="name"
            defaultValue={company?.name ?? ""}
            required
            autoFocus={!company}
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t("fields.taxId")} htmlFor="c-tax" error={fe(errs, "tax_id")}>
            <Input id="c-tax" name="tax_id" defaultValue={company?.tax_id ?? ""} />
          </Field>
          <Field label={t("fields.sector")} htmlFor="c-sector">
            <Input id="c-sector" name="sector" defaultValue={company?.sector ?? ""} />
          </Field>
          <Field label={t("fields.phone")} htmlFor="c-phone" error={fe(errs, "phone")}>
            <Input id="c-phone" name="phone" type="tel" defaultValue={company?.phone ?? ""} />
          </Field>
          <Field label={t("fields.email")} htmlFor="c-email" error={fe(errs, "email")}>
            <Input id="c-email" name="email" type="email" defaultValue={company?.email ?? ""} />
          </Field>
          <Field label={t("fields.website")} htmlFor="c-web">
            <Input id="c-web" name="website" defaultValue={company?.website ?? ""} />
          </Field>
          <Field label={t("fields.region")} htmlFor="c-region">
            <Input id="c-region" name="region" defaultValue={company?.region ?? ""} />
          </Field>
          <Field label={t("fields.countryCode")} htmlFor="c-country" error={fe(errs, "country")}>
            <Input
              id="c-country"
              name="country"
              maxLength={2}
              defaultValue={company?.country ?? defaultCountry}
              className="uppercase"
            />
          </Field>
          <Field label={t("fields.source")} htmlFor="c-source">
            <Input id="c-source" name="source" defaultValue={company?.source ?? ""} />
          </Field>
        </div>
        <Field label={t("fields.consentBasis")} htmlFor="c-consent" hint={t("crm.consentHint")}>
          <NativeSelect
            id="c-consent"
            name="consent_basis"
            defaultValue={company?.consent_basis ?? ""}
          >
            <option value="">—</option>
            {CONSENT_BASES.map((c) => (
              <option key={c} value={c}>
                {t(`consent.${c}`)}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </fieldset>
      {!disabled ? (
        <div className="flex justify-end gap-2 pt-1">
          {onCancel ? (
            <Button type="button" variant="ghost" onClick={onCancel}>
              {t("common.cancel")}
            </Button>
          ) : null}
          <Button type="submit" disabled={pending}>
            {t("common.save")}
          </Button>
        </div>
      ) : null}
    </form>
  );
}
