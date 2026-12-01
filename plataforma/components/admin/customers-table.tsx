"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useFormatter, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { DataTable } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import type { CustomerRow } from "@/lib/admin/data";

export const ORG_STATUS_VARIANT = {
  active: "success",
  past_due: "warning",
  locked: "destructive",
  canceled: "default",
} as const;

export function CustomersTable({ rows }: { rows: CustomerRow[] }) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const columns = useMemo<ColumnDef<CustomerRow, unknown>[]>(
    () => [
      {
        accessorKey: "name",
        header: t("admin.customers.organization"),
        meta: { label: t("admin.customers.organization") },
        enableHiding: false,
        cell: (c) => <span className="font-medium">{c.getValue() as string}</span>,
      },
      {
        accessorKey: "country",
        header: t("fields.countryCode"),
        meta: { label: t("fields.countryCode") },
        filterFn: "equalsString",
      },
      {
        id: "modules",
        accessorFn: (r) => r.modules.map((k) => t(`modules.${k}.name`)).join(", "),
        header: t("billing.modules"),
        meta: { label: t("billing.modules") },
      },
      {
        accessorKey: "seats",
        header: t("billing.seats"),
        meta: { label: t("billing.seats") },
        enableGlobalFilter: false,
      },
      {
        accessorKey: "monthlyCents",
        header: t("admin.customers.monthly"),
        meta: { label: t("admin.customers.monthly") },
        enableGlobalFilter: false,
        cell: (c) =>
          format.number((c.getValue() as number) / 100, { style: "currency", currency: "EUR" }),
      },
      {
        id: "status",
        accessorFn: (r) => t(`orgStatus.${r.status}`),
        header: t("billing.status"),
        meta: { label: t("billing.status") },
        filterFn: "equalsString",
        cell: (c) => (
          <Badge variant={ORG_STATUS_VARIANT[c.row.original.status]}>
            {t(`orgStatus.${c.row.original.status}`)}
          </Badge>
        ),
      },
      {
        accessorKey: "nextCharge",
        header: t("billing.nextCharge"),
        meta: { label: t("billing.nextCharge") },
        enableGlobalFilter: false,
        cell: (c) =>
          c.getValue() ? format.dateTime(new Date(c.getValue() as string), "short") : "—",
      },
      {
        accessorKey: "created_at",
        header: t("admin.customers.since"),
        meta: { label: t("admin.customers.since") },
        enableGlobalFilter: false,
        cell: (c) => format.dateTime(new Date(c.getValue() as string), "short"),
      },
    ],
    [t, format],
  );

  return (
    <DataTable
      columns={columns}
      data={rows}
      storageKey="admin:customers"
      facets={[
        {
          columnId: "status",
          label: t("billing.status"),
          options: [...new Set(rows.map((r) => t(`orgStatus.${r.status}`)))],
        },
        {
          columnId: "country",
          label: t("fields.countryCode"),
          options: [...new Set(rows.map((r) => r.country))].sort(),
        },
      ]}
      onRowClick={(r) => router.push(`/admin/customers/${r.id}`)}
      searchPlaceholder={t("admin.customers.search")}
      emptyMessage={t("admin.customers.empty")}
    />
  );
}
