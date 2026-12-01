"use client";

import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Columns3, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export interface FacetFilter {
  columnId: string;
  label: string;
  options: string[];
}

/**
 * Tabla densa reutilizable: búsqueda, filtros por columna, ordenación,
 * columnas configurables (guardadas por navegador) y paginación.
 */
export function DataTable<T extends { id: string }>({
  columns,
  data,
  storageKey,
  facets = [],
  defaultHidden = [],
  onRowClick,
  toolbar,
  searchPlaceholder,
  emptyMessage,
}: {
  columns: ColumnDef<T, unknown>[];
  data: T[];
  storageKey: string;
  facets?: FacetFilter[];
  defaultHidden?: string[];
  onRowClick?: (row: T) => void;
  toolbar?: React.ReactNode;
  searchPlaceholder: string;
  emptyMessage: string;
}) {
  const t = useTranslations();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [visibility, setVisibility] = useState<VisibilityState>(() =>
    Object.fromEntries(defaultHidden.map((id) => [id, false])),
  );

  // Columnas visibles: preferencia por navegador (comodidad, no crítico).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`cols:${storageKey}`);
      if (saved) setVisibility(JSON.parse(saved) as VisibilityState);
    } catch {
      /* almacenamiento no disponible */
    }
  }, [storageKey]);
  useEffect(() => {
    try {
      localStorage.setItem(`cols:${storageKey}`, JSON.stringify(visibility));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [storageKey, visibility]);

  // TanStack Table no es compatible con React Compiler: se omite la memoización.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, columnFilters, columnVisibility: visibility },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: "includesString",
    initialState: { pagination: { pageSize: 50 } },
  });

  const rows = table.getRowModel().rows;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const page = table.getState().pagination;

  const hideable = useMemo(() => table.getAllLeafColumns().filter((c) => c.getCanHide()), [table]);

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2 px-6">
        <div className="relative w-full max-w-xs">
          <Search className="text-muted-foreground pointer-events-none absolute top-2 left-2.5 size-4" />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="pl-8"
          />
        </div>
        {facets.map((f) =>
          f.options.length > 0 ? (
            <NativeSelect
              key={f.columnId}
              aria-label={f.label}
              className="w-auto min-w-36"
              value={(table.getColumn(f.columnId)?.getFilterValue() as string) ?? ""}
              onChange={(e) =>
                table.getColumn(f.columnId)?.setFilterValue(e.target.value || undefined)
              }
            >
              <option value="">{f.label}</option>
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </NativeSelect>
          ) : null,
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="default">
              <Columns3 /> {t("table.columns")}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>{t("table.visibleColumns")}</DropdownMenuLabel>
            {hideable.map((c) => (
              <DropdownMenuCheckboxItem
                key={c.id}
                checked={c.getIsVisible()}
                onCheckedChange={(v) => c.toggleVisibility(Boolean(v))}
                onSelect={(e) => e.preventDefault()}
              >
                {(c.columnDef.meta as { label?: string } | undefined)?.label ?? c.id}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="ml-auto flex items-center gap-2">{toolbar}</div>
      </div>

      <div className="border-y">
        <Table>
          <THead>
            {table.getHeaderGroups().map((hg) => (
              <TR key={hg.id}>
                {hg.headers.map((h) => {
                  const sorted = h.column.getIsSorted();
                  return (
                    <TH
                      key={h.id}
                      className={cn(
                        "first:pl-6",
                        h.column.getCanSort() && "cursor-pointer select-none",
                      )}
                      aria-sort={
                        sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {h.isPlaceholder ? null : h.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={h.column.getToggleSortingHandler()}
                          className="hover:text-foreground inline-flex items-center gap-1"
                        >
                          {flexRender(h.column.columnDef.header, h.getContext())}
                          {sorted === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : sorted === "desc" ? (
                            <ArrowDown className="size-3" />
                          ) : null}
                        </button>
                      ) : (
                        flexRender(h.column.columnDef.header, h.getContext())
                      )}
                    </TH>
                  );
                })}
              </TR>
            ))}
          </THead>
          <TBody>
            {rows.length === 0 ? (
              <TR>
                <TD
                  colSpan={table.getVisibleLeafColumns().length}
                  className="text-muted-foreground h-20 pl-6"
                >
                  {emptyMessage}
                </TD>
              </TR>
            ) : (
              rows.map((row) => (
                <TR
                  key={row.id}
                  className={cn(onRowClick && "hover:bg-surface cursor-pointer")}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  onKeyDown={
                    onRowClick ? (e) => e.key === "Enter" && onRowClick(row.original) : undefined
                  }
                  tabIndex={onRowClick ? 0 : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TD key={cell.id} className="max-w-72 truncate first:pl-6">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TD>
                  ))}
                </TR>
              ))
            )}
          </TBody>
        </Table>
      </div>

      <div className="text-muted-foreground tabular flex items-center justify-between px-6 pb-6 text-xs">
        <span>{t("table.rows", { count: filteredCount })}</span>
        {table.getPageCount() > 1 ? (
          <div className="flex items-center gap-2">
            <span>
              {t("table.page", { page: page.pageIndex + 1, total: table.getPageCount() })}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              {t("table.previous")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              {t("table.next")}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
