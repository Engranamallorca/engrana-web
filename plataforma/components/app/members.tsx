"use client";

import { useActionState, useEffect, useRef, useTransition } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Trash2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { FormError } from "@/components/app/form-error";
import { changeMemberRole, inviteMember, removeMember, revokeInvitation } from "@/lib/actions/org";
import type { ActionResult } from "@/lib/actions";

const ROLES = ["owner", "admin", "manager", "sales"] as const;

export function InviteForm({
  slug,
  seats,
  canManage,
}: {
  slug: string;
  seats: { used: number; limit: number; available: number };
  canManage: boolean;
}) {
  const t = useTranslations();
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    inviteMember.bind(null, slug),
    null,
  );
  useEffect(() => {
    if (state?.ok) {
      toast(t("members.invited"), "success");
      formRef.current?.reset();
    }
  }, [state, t, toast]);

  if (seats.available <= 0) {
    return (
      <Alert variant="warning" className="items-center">
        <span className="flex-1">{t("members.noSeats", { limit: seats.limit })}</span>
        {canManage ? (
          <Link
            href={`/${slug}/billing`}
            className={buttonVariants({ size: "sm", variant: "outline" })}
          >
            {t("members.addSeats")}
          </Link>
        ) : null}
      </Alert>
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      className="grid gap-3 sm:grid-cols-[1fr_10rem_auto] sm:items-end"
    >
      <Field label={t("fields.email")} htmlFor="inv-email">
        <Input id="inv-email" name="email" type="email" required />
      </Field>
      <Field label={t("fields.role")} htmlFor="inv-role">
        <NativeSelect id="inv-role" name="role" defaultValue="sales">
          {ROLES.filter((r) => r !== "owner").map((r) => (
            <option key={r} value={r}>
              {t(`roles.${r}`)}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Button type="submit" disabled={pending}>
        {t("members.invite")}
      </Button>
      {state && !state.ok ? (
        <div className="sm:col-span-3">
          <FormError
            error={state.error === "errors.validation" ? "validation.email" : state.error}
          />
          {state.error === "errors.seatLimit" && canManage ? (
            <Link
              href={`/${slug}/billing`}
              className="text-primary mt-2 inline-block text-[13px] hover:underline"
            >
              {t("members.addSeats")}
            </Link>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

export function MembersTable({
  slug,
  members,
  currentUserId,
  canManage,
  isOwner,
}: {
  slug: string;
  members: Array<{
    id: string;
    user_id: string;
    name: string;
    email: string;
    role: string;
    created_at: string;
  }>;
  currentUserId: string;
  canManage: boolean;
  isOwner: boolean;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const toast = useToast();
  const [pending, start] = useTransition();
  return (
    <Table>
      <THead>
        <TR>
          <TH className="pl-4">{t("fields.fullName")}</TH>
          <TH>{t("fields.email")}</TH>
          <TH>{t("fields.role")}</TH>
          <TH>{t("members.since")}</TH>
          <TH />
        </TR>
      </THead>
      <TBody>
        {members.map((m) => (
          <TR key={m.id}>
            <TD className="pl-4 font-medium">
              {m.name || "—"}{" "}
              {m.user_id === currentUserId ? (
                <Badge variant="outline">{t("members.you")}</Badge>
              ) : null}
            </TD>
            <TD className="text-muted-foreground">{m.email}</TD>
            <TD>
              {canManage && m.user_id !== currentUserId ? (
                <NativeSelect
                  aria-label={t("fields.role")}
                  className="h-7 w-36"
                  defaultValue={m.role}
                  disabled={pending}
                  onChange={(e) =>
                    start(async () => {
                      const r = await changeMemberRole(slug, m.id, e.target.value);
                      toast(r.ok ? t("common.saved") : t(r.error), r.ok ? "success" : "error");
                    })
                  }
                >
                  {ROLES.filter((r) => isOwner || r !== "owner" || m.role === "owner").map((r) => (
                    <option key={r} value={r}>
                      {t(`roles.${r}`)}
                    </option>
                  ))}
                </NativeSelect>
              ) : (
                t(`roles.${m.role}`)
              )}
            </TD>
            <TD className="text-muted-foreground tabular">
              {format.dateTime(new Date(m.created_at), "short")}
            </TD>
            <TD className="text-right">
              {canManage && m.user_id !== currentUserId ? (
                <ConfirmDialog
                  trigger={
                    <Button variant="ghost" size="icon" aria-label={t("members.remove")}>
                      <Trash2 />
                    </Button>
                  }
                  title={t("members.removeTitle", { name: m.name || m.email })}
                  description={t("members.removeDescription")}
                  confirmLabel={t("members.remove")}
                  cancelLabel={t("common.cancel")}
                  destructive
                  onConfirm={async () => {
                    const r = await removeMember(slug, m.id);
                    if (!r.ok) toast(t(r.error), "error");
                  }}
                />
              ) : null}
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}

export function InvitationsTable({
  slug,
  invitations,
}: {
  slug: string;
  invitations: Array<{ id: string; email: string; role: string; expires_at: string }>;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const toast = useToast();
  return (
    <Table>
      <THead>
        <TR>
          <TH className="pl-4">{t("fields.email")}</TH>
          <TH>{t("fields.role")}</TH>
          <TH>{t("members.expires")}</TH>
          <TH />
        </TR>
      </THead>
      <TBody>
        {invitations.map((i) => {
          const expired = new Date(i.expires_at) < new Date();
          return (
            <TR key={i.id}>
              <TD className="pl-4">{i.email}</TD>
              <TD>{t(`roles.${i.role}`)}</TD>
              <TD className="tabular">
                {expired ? (
                  <Badge variant="destructive">{t("members.expired")}</Badge>
                ) : (
                  format.dateTime(new Date(i.expires_at), "short")
                )}
              </TD>
              <TD className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    const r = await revokeInvitation(slug, i.id);
                    if (!r.ok) toast(t(r.error), "error");
                  }}
                >
                  {t("members.revoke")}
                </Button>
              </TD>
            </TR>
          );
        })}
      </TBody>
    </Table>
  );
}
