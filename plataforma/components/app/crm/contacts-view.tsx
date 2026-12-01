"use client";

import { useCallback, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useFormatter, useTranslations } from "next-intl";
import { MailX, Pencil, Plus, Trash2 } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { DataTable } from "@/components/app/data-table";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useToast } from "@/components/ui/toast";
import { deleteContact, setContactUnsubscribed } from "@/lib/actions/crm";
import { ContactForm } from "./contact-form";
import type { ContactRow, CrmPermissions } from "./types";

type SheetState = { mode: "view" | "edit"; id: string } | { mode: "new" } | null;

export function ContactsView({
  slug,
  contacts,
  companies,
  perms,
  initialOpenId,
}: {
  slug: string;
  contacts: ContactRow[];
  companies: Array<{ id: string; name: string }>;
  perms: CrmPermissions;
  initialOpenId?: string;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const toast = useToast();
  const [sheet, setSheet] = useState<SheetState>(() =>
    initialOpenId && contacts.some((c) => c.id === initialOpenId)
      ? { mode: "view", id: initialOpenId }
      : null,
  );

  const columns = useMemo<ColumnDef<ContactRow, unknown>[]>(
    () => [
      {
        accessorKey: "name",
        header: t("fields.contactName"),
        meta: { label: t("fields.contactName") },
        enableHiding: false,
        cell: (c) => <span className="font-medium">{c.getValue() as string}</span>,
      },
      {
        accessorKey: "company_name",
        header: t("fields.company"),
        meta: { label: t("fields.company") },
        filterFn: "equalsString",
      },
      { accessorKey: "role", header: t("fields.role"), meta: { label: t("fields.role") } },
      { accessorKey: "email", header: t("fields.email"), meta: { label: t("fields.email") } },
      { accessorKey: "phone", header: t("fields.phone"), meta: { label: t("fields.phone") } },
      { accessorKey: "source", header: t("fields.source"), meta: { label: t("fields.source") } },
      {
        id: "unsubscribed",
        accessorFn: (r) => (r.unsubscribed_at ? t("contacts.unsubscribed") : ""),
        header: t("contacts.communications"),
        meta: { label: t("contacts.communications") },
        cell: (c) =>
          c.row.original.unsubscribed_at ? (
            <Badge variant="warning">{t("contacts.unsubscribed")}</Badge>
          ) : null,
      },
      {
        accessorKey: "created_at",
        header: t("fields.createdAt"),
        meta: { label: t("fields.createdAt") },
        cell: (c) => (
          <span className="text-muted-foreground tabular">
            {format.dateTime(new Date(c.getValue() as string), "short")}
          </span>
        ),
        enableGlobalFilter: false,
      },
    ],
    [t, format],
  );

  const facets = useMemo(
    () => [
      {
        columnId: "company_name",
        label: t("fields.company"),
        options: [
          ...new Set(contacts.map((c) => c.company_name).filter((v): v is string => Boolean(v))),
        ].sort(),
      },
    ],
    [contacts, t],
  );

  const current =
    sheet && sheet.mode !== "new" ? (contacts.find((c) => c.id === sheet.id) ?? null) : null;
  const onSaved = useCallback(
    (id: string) => {
      setSheet({ mode: "view", id });
      router.refresh();
    },
    [router],
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={contacts}
        storageKey={`contacts:${slug}`}
        facets={facets}
        defaultHidden={["source"]}
        onRowClick={(r) => setSheet({ mode: "view", id: r.id })}
        searchPlaceholder={t("contacts.search")}
        emptyMessage={contacts.length === 0 ? t("contacts.empty") : t("table.noResults")}
        toolbar={
          perms.canWrite ? (
            <Button onClick={() => setSheet({ mode: "new" })}>
              <Plus /> {t("contacts.new")}
            </Button>
          ) : null
        }
      />
      <Sheet open={sheet !== null} onOpenChange={(o) => !o && setSheet(null)}>
        <SheetContent closeLabel={t("common.close")} aria-describedby={undefined}>
          {sheet?.mode === "new" ? (
            <>
              <SheetHeader>
                <SheetTitle>{t("contacts.new")}</SheetTitle>
              </SheetHeader>
              <SheetBody>
                <ContactForm
                  slug={slug}
                  contact={null}
                  companies={companies}
                  onSaved={onSaved}
                  onCancel={() => setSheet(null)}
                />
              </SheetBody>
            </>
          ) : current ? (
            <>
              <SheetHeader>
                <SheetTitle>{current.name}</SheetTitle>
                <SheetDescription>
                  {[current.role, current.company_name].filter(Boolean).join(" · ") || "—"}
                </SheetDescription>
                {sheet?.mode === "view" && perms.canWrite ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSheet({ mode: "edit", id: current.id })}
                    >
                      <Pencil /> {t("common.edit")}
                    </Button>
                    {current.phone ? (
                      <a
                        href={`tel:${current.phone}`}
                        className={buttonVariants({ size: "sm", variant: "outline" })}
                      >
                        {t("crm.call")}
                      </a>
                    ) : null}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={async () => {
                        const r = await setContactUnsubscribed(
                          slug,
                          current.id,
                          !current.unsubscribed_at,
                        );
                        if (!r.ok) toast(t(r.error), "error");
                        else router.refresh();
                      }}
                    >
                      <MailX />{" "}
                      {current.unsubscribed_at
                        ? t("contacts.resubscribe")
                        : t("contacts.unsubscribe")}
                    </Button>
                    {perms.canDelete ? (
                      <ConfirmDialog
                        trigger={
                          <Button size="sm" variant="ghost" className="text-destructive">
                            <Trash2 /> {t("common.delete")}
                          </Button>
                        }
                        title={t("contacts.deleteTitle", { name: current.name })}
                        confirmLabel={t("common.delete")}
                        cancelLabel={t("common.cancel")}
                        destructive
                        onConfirm={async () => {
                          const r = await deleteContact(slug, current.id);
                          if (!r.ok) toast(t(r.error), "error");
                          else {
                            setSheet(null);
                            router.refresh();
                          }
                        }}
                      />
                    ) : null}
                  </div>
                ) : null}
              </SheetHeader>
              <SheetBody>
                {sheet?.mode === "edit" ? (
                  <ContactForm
                    key={current.id}
                    slug={slug}
                    contact={current}
                    companies={companies}
                    onSaved={onSaved}
                    onCancel={() => setSheet({ mode: "view", id: current.id })}
                  />
                ) : (
                  <dl className="grid grid-cols-[9rem_1fr] gap-x-3 gap-y-2 text-[13px]">
                    {(
                      [
                        [t("fields.company"), current.company_name],
                        [t("fields.role"), current.role],
                        [t("fields.email"), current.email],
                        [t("fields.phone"), current.phone],
                        [t("fields.source"), current.source],
                        [
                          t("fields.consentBasis"),
                          current.consent_basis ? t(`consent.${current.consent_basis}`) : null,
                        ],
                        [
                          t("contacts.communications"),
                          current.unsubscribed_at
                            ? t("contacts.unsubscribedOn", {
                                date: format.dateTime(new Date(current.unsubscribed_at), "short"),
                              })
                            : t("contacts.subscribed"),
                        ],
                      ] as Array<[string, string | null]>
                    ).map(([label, value]) => (
                      <div key={label} className="contents">
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="break-words">{value || "—"}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </SheetBody>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  );
}
