"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/app/form-error";
import { acceptInvitation } from "@/lib/actions/org";

export function AcceptInvitationButton({ token }: { token: string }) {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <div className="grid gap-3">
      <FormError error={error} />
      <Button
        disabled={pending}
        onClick={() =>
          start(async () => {
            const r = await acceptInvitation(token);
            if (!r.ok) setError(r.error);
          })
        }
      >
        {t("invite.accept")}
      </Button>
    </div>
  );
}
