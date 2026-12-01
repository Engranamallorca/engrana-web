"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { FormError } from "@/components/app/form-error";
import { openCustomerPortal } from "@/lib/actions/billing";

export function PortalButton({
  slug,
  label,
  variant,
}: {
  slug: string;
  label?: string;
  variant?: ButtonProps["variant"];
}) {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <div className="grid gap-2">
      <div>
        <Button
          variant={variant}
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await openCustomerPortal(slug);
              if (!r.ok) return setError(r.error);
              window.location.href = r.data.url;
            })
          }
        >
          {label ?? t("billing.portal")} <ExternalLink />
        </Button>
      </div>
      <FormError error={error} />
    </div>
  );
}
