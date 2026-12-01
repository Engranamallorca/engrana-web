"use client";

import { useActionState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { FormError, useFieldError } from "@/components/app/form-error";
import { saveContact } from "@/lib/actions/crm";
import { CONSENT_BASES } from "@/lib/schemas/crm";
import type { ActionResult } from "@/lib/actions";
import type { ContactRow } from "./types";

export function ContactForm({
  slug,
  contact,
  companies,
  fixedCompanyId,
  disabled,
  onSaved,
  onCancel,
}: {
  slug: string;
  contact: ContactRow | null;
  companies: Array<{ id: string; name: string }>;
  fixedCompanyId?: string;
  disabled?: boolean;
  onSaved: (id: string) => void;
  onCancel?: () => void;
}) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<ActionResult<{ id: string }> | null, FormData>(
    saveContact.bind(null, slug, contact?.id ?? null),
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
        <Field label={t("fields.contactName")} htmlFor="p-name" error={fe(errs, "name")}>
          <Input
            id="p-name"
            name="name"
            defaultValue={contact?.name ?? ""}
            required
            autoFocus={!contact}
          />
        </Field>
        {fixedCompanyId ? (
          <input type="hidden" name="company_id" value={fixedCompanyId} />
        ) : (
          <Field label={t("fields.company")} htmlFor="p-company">
            <NativeSelect id="p-company" name="company_id" defaultValue={contact?.company_id ?? ""}>
              <option value="">—</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t("fields.role")} htmlFor="p-role">
            <Input id="p-role" name="role" defaultValue={contact?.role ?? ""} />
          </Field>
          <Field label={t("fields.phone")} htmlFor="p-phone">
            <Input id="p-phone" name="phone" type="tel" defaultValue={contact?.phone ?? ""} />
          </Field>
          <Field label={t("fields.email")} htmlFor="p-email" error={fe(errs, "email")}>
            <Input id="p-email" name="email" type="email" defaultValue={contact?.email ?? ""} />
          </Field>
          <Field label={t("fields.source")} htmlFor="p-source">
            <Input id="p-source" name="source" defaultValue={contact?.source ?? ""} />
          </Field>
        </div>
        <Field label={t("fields.consentBasis")} htmlFor="p-consent" hint={t("crm.consentHint")}>
          <NativeSelect
            id="p-consent"
            name="consent_basis"
            defaultValue={contact?.consent_basis ?? ""}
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
