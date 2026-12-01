"use client";

import { useCallback, useMemo, useState, useTransition } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useFormatter, useTranslations } from "next-intl";
import { Pencil, Plus, Trash2, Upload, UserPlus } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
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
import { deleteCompany } from "@/lib/actions/crm";
import { CompanyForm } from "./company-form";
import { ContactForm } from "./contact-form";
import type { CompanyRow, ContactRow, CrmPermissions } from "./types";

type SheetState = { mode: "view" | "edit"; id: string } | { mode: "new" } | null;

export function CompaniesView({
  slug,
  companies,
  contacts,
  members,
  perms,
  defaultCountry,
  initialOpenId,
}: {
  slug: string;
  companies: CompanyRow[];
  contacts: ContactRow[];
  members: Record<string, string>;
  perms: CrmPermissions;
  defaultCountry: string;
  initialOpenId?: string;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const [sheet, setSheet] = useState<SheetState>(() =>
    initialOpenId && companies.some((c) => c.id === initialOpenId)
      ? { mode: "view", id: initialOpenId }
      : null,
  );

  const columns = useMemo<ColumnDef<CompanyRow, unknown>[]>(
    () => [
      {
        accessorKey: "name",
        header: t("fields.companyName"),
        meta: { label: t("fields.companyName") },
        enableHiding: false,
        cell: (c) => <span className="font-medium">{c.getValue() as string}</span>,
      },
      { accessorKey: "tax_id", header: t("fields.taxId"), meta: { label: t("fields.taxId") } },
      {
        accessorKey: "sector",
        header: t("fields.sector"),
        meta: { label: t("fields.sector") },
        filterFn: "equalsString",
      },
      {
        accessorKey: "region",
        header: t("fields.region"),
        meta: { label: t("fields.region") },
        filterFn: "equalsString",
      },
      {
        accessorKey: "country",
        header: t("fields.countryCode"),
        meta: { label: t("fields.countryCode") },
      },
      { accessorKey: "phone", header: t("fields.phone"), meta: { label: t("fields.phone") } },
      { accessorKey: "email", header: t("fields.email"), meta: { label: t("fields.email") } },
      { accessorKey: "domain", header: t("fields.website"), meta: { label: t("fields.website") } },
      {
        id: "owner",
        accessorFn: (r) => (r.owner_user_id ? (members[r.owner_user_id] ?? "") : ""),
        header: t("fields.owner"),
        meta: { label: t("fields.owner") },
      },
      { accessorKey: "source", header: t("fields.source"), meta: { label: t("fields.source") } },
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
    [t, format, members],
  );

  const facets = useMemo(
    () => [
      {
        columnId: "sector",
        label: t("fields.sector"),
        options: uniq(companies.map((c) => c.sector)),
      },
      {
        columnId: "region",
        label: t("fields.region"),
        options: uniq(companies.map((c) => c.region)),
      },
    ],
    [companies, t],
  );

  const current =
    sheet && sheet.mode !== "new" ? (companies.find((c) => c.id === sheet.id) ?? null) : null;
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
        data={companies}
        storageKey={`companies:${slug}`}
        facets={facets}
        defaultHidden={["country", "email", "domain", "source", "owner"]}
        onRowClick={(r) => setSheet({ mode: "view", id: r.id })}
        searchPlaceholder={t("companies.search")}
        emptyMessage={companies.length === 0 ? t("companies.empty") : t("table.noResults")}
        toolbar={
          perms.canWrite ? (
            <>
              <Link
                href={`/${slug}/companies/import`}
                className={buttonVariants({ variant: "outline" })}
              >
                <Upload /> {t("companies.import.cta")}
              </Link>
              <Button onClick={() => setSheet({ mode: "new" })}>
                <Plus /> {t("companies.new")}
              </Button>
            </>
          ) : null
        }
      />

      <Sheet open={sheet !== null} onOpenChange={(o) => !o && setSheet(null)}>
        <SheetContent closeLabel={t("common.close")} aria-describedby={undefined}>
          {sheet?.mode === "new" ? (
            <>
              <SheetHeader>
                <SheetTitle>{t("companies.new")}</SheetTitle>
              </SheetHeader>
              <SheetBody>
                <CompanyForm
                  slug={slug}
                  company={null}
                  defaultCountry={defaultCountry}
                  onSaved={onSaved}
                  onCancel={() => setSheet(null)}
                />
              </SheetBody>
            </>
          ) : current ? (
            <CompanyDetail
              key={`${current.id}-${sheet?.mode}`}
              slug={slug}
              company={current}
              contacts={contacts.filter((c) => c.company_id === current.id)}
              editing={sheet?.mode === "edit"}
              perms={perms}
              defaultCountry={defaultCountry}
              onEdit={() => setSheet({ mode: "edit", id: current.id })}
              onView={() => setSheet({ mode: "view", id: current.id })}
              onSaved={onSaved}
              onDeleted={() => {
                setSheet(null);
                router.refresh();
              }}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  );
}

function CompanyDetail({
  slug,
  company,
  contacts,
  editing,
  perms,
  defaultCountry,
  onEdit,
  onView,
  onSaved,
  onDeleted,
}: {
  slug: string;
  company: CompanyRow;
  contacts: ContactRow[];
  editing: boolean;
  perms: CrmPermissions;
  defaultCountry: string;
  onEdit: () => void;
  onView: () => void;
  onSaved: (id: string) => void;
  onDeleted: () => void;
}) {
  const t = useTranslations();
  const toast = useToast();
  const router = useRouter();
  const [addingContact, setAddingContact] = useState(false);
  const [, start] = useTransition();

  const fields: Array<[string, string | null]> = [
    [t("fields.taxId"), company.tax_id],
    [t("fields.phone"), company.phone],
    [t("fields.email"), company.email],
    [t("fields.website"), company.website],
    [t("fields.sector"), company.sector],
    [t("fields.region"), [company.region, company.country].filter(Boolean).join(", ") || null],
    [t("fields.source"), company.source],
    [
      t("fields.consentBasis"),
      company.consent_basis ? t(`consent.${company.consent_basis}`) : null,
    ],
  ];

  return (
    <>
      <SheetHeader>
        <SheetTitle>{company.name}</SheetTitle>
        <SheetDescription>{company.tax_id ?? t("companies.noTaxId")}</SheetDescription>
        {!editing && perms.canWrite ? (
          <div className="mt-2 flex gap-2">
            <Button size="sm" variant="outline" onClick={onEdit}>
              <Pencil /> {t("common.edit")}
            </Button>
            {company.phone ? (
              <a
                href={`tel:${company.phone}`}
                className={buttonVariants({ size: "sm", variant: "outline" })}
              >
                {t("crm.call")}
              </a>
            ) : null}
            {perms.canDelete ? (
              <ConfirmDialog
                trigger={
                  <Button size="sm" variant="ghost" className="text-destructive">
                    <Trash2 /> {t("common.delete")}
                  </Button>
                }
                title={t("companies.deleteTitle", { name: company.name })}
                description={t("companies.deleteDescription")}
                confirmLabel={t("common.delete")}
                cancelLabel={t("common.cancel")}
                destructive
                onConfirm={async () => {
                  const r = await deleteCompany(slug, company.id);
                  if (!r.ok) toast(t(r.error), "error");
                  else onDeleted();
                }}
              />
            ) : null}
          </div>
        ) : null}
      </SheetHeader>
      <SheetBody className="grid content-start gap-6">
        {editing ? (
          <CompanyForm
            slug={slug}
            company={company}
            defaultCountry={defaultCountry}
            onSaved={onSaved}
            onCancel={onView}
          />
        ) : (
          <dl className="grid grid-cols-[9rem_1fr] gap-x-3 gap-y-2 text-[13px]">
            {fields.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="break-words">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        )}

        <section className="grid gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[13px] font-semibold">{t("nav.contacts")}</h3>
            {perms.canWrite && !addingContact ? (
              <Button size="sm" variant="ghost" onClick={() => setAddingContact(true)}>
                <UserPlus /> {t("contacts.new")}
              </Button>
            ) : null}
          </div>
          {addingContact ? (
            <div className="rounded-md border p-3">
              <ContactForm
                slug={slug}
                contact={null}
                companies={[]}
                fixedCompanyId={company.id}
                onSaved={() => {
                  setAddingContact(false);
                  start(() => router.refresh());
                }}
                onCancel={() => setAddingContact(false)}
              />
            </div>
          ) : null}
          {contacts.length === 0 && !addingContact ? (
            <p className="text-muted-foreground text-[13px]">{t("companies.noContacts")}</p>
          ) : (
            <ul className="divide-y rounded-md border">
              {contacts.map((c) => (
                <li key={c.id} className="flex items-center gap-2 px-3 py-2 text-[13px]">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{c.name}</p>
                    <p className="text-muted-foreground truncate text-xs">
                      {[c.role, c.email, c.phone].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  {c.unsubscribed_at ? (
                    <Badge variant="warning">{t("contacts.unsubscribed")}</Badge>
                  ) : null}
                  {c.phone ? (
                    <a
                      href={`tel:${c.phone}`}
                      className={buttonVariants({ size: "sm", variant: "ghost" })}
                    >
                      {t("crm.call")}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>
      </SheetBody>
    </>
  );
}

function uniq(values: Array<string | null>): string[] {
  return [...new Set(values.filter((v): v is string => Boolean(v)))].sort((a, b) =>
    a.localeCompare(b),
  );
}
