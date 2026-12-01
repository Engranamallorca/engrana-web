"use client";

import { useState, useTransition } from "react";
import { useTranslations, useFormatter } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { FormError } from "@/components/app/form-error";
import { startModuleCheckout } from "@/lib/actions/billing";

export function ActivateModuleForm({
  slug,
  moduleKey,
  unitAmountCents,
  defaultSeats,
  hasSubscription,
}: {
  slug: string;
  moduleKey: string;
  unitAmountCents: number;
  defaultSeats: number;
  hasSubscription: boolean;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const [seats, setSeats] = useState(defaultSeats);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const total = unitAmountCents * Math.max(1, seats || 1);

  return (
    <div className="grid max-w-sm gap-4">
      <Field label={t("billing.seats")} htmlFor="seats" hint={t("billing.seatsHint")}>
        <Input
          id="seats"
          type="number"
          min={1}
          max={500}
          value={seats}
          onChange={(e) => setSeats(Number.parseInt(e.target.value, 10) || 1)}
          className="tabular w-28"
        />
      </Field>
      <p className="tabular text-[13px]">
        {t("billing.monthlyTotal")}:{" "}
        <strong>{format.number(total / 100, { style: "currency", currency: "EUR" })}</strong>{" "}
        <span className="text-muted-foreground">{t("billing.plusVat")}</span>
      </p>
      <FormError error={error} />
      <div>
        <Button
          disabled={pending}
          onClick={() =>
            start(async () => {
              setError(null);
              const r = await startModuleCheckout(slug, moduleKey, seats);
              if (!r.ok) return setError(r.error);
              if (r.data.url) window.location.href = r.data.url;
              else router.push(`/${slug}/billing?added=${moduleKey}`);
            })
          }
        >
          {hasSubscription ? t("activate.addToSubscription") : t("activate.checkout")}
        </Button>
      </div>
      {hasSubscription ? (
        <p className="text-muted-foreground text-xs">{t("activate.prorationNote")}</p>
      ) : null}
    </div>
  );
}
