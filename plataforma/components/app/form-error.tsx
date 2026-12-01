"use client";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";

/** Muestra el error de una Server Action (clave i18n). */
export function FormError({ error }: { error?: string | null }) {
  const t = useTranslations();
  if (!error) return null;
  return (
    <Alert variant="destructive" role="alert">
      {t.has(error) ? t(error) : t("errors.unexpected")}
    </Alert>
  );
}

/** Mensaje de un campo concreto (Zod) → texto legible. */
export function useFieldError() {
  const t = useTranslations();
  return (fieldErrors: Record<string, string> | undefined, name: string): string | undefined => {
    const raw = fieldErrors?.[name];
    if (!raw) return undefined;
    const key = `validation.${name}`;
    return t.has(key) ? t(key) : t("validation.invalid");
  };
}
