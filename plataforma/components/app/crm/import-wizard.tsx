"use client";

import { useMemo, useState, useTransition } from "react";
import Papa from "papaparse";
import { useTranslations } from "next-intl";
import { FileUp } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Field, Input, NativeSelect } from "@/components/ui/input";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { FormError } from "@/components/app/form-error";
import { detectColumns, IMPORT_FIELDS, type ImportField } from "@/lib/import/columns";
import type { AnalyzedRow } from "@/lib/import/dedupe";
import { CONSENT_BASES } from "@/lib/schemas/crm";
import { analyzeImportRows, commitImport } from "@/lib/actions/crm";

const MAX_ROWS = 5000;

type Step = "upload" | "map" | "review" | "done";

export function ImportWizard({ slug }: { slug: string }) {
  const t = useTranslations();
  const [step, setStep] = useState<Step>("upload");
  const [fileName, setFileName] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Array<ImportField | null>>([]);
  const [analyzed, setAnalyzed] = useState<AnalyzedRow[]>([]);
  const [includePossible, setIncludePossible] = useState(false);
  const [source, setSource] = useState("");
  const [consent, setConsent] = useState<string>("legitimate_interest");
  const [result, setResult] = useState<{
    companies: number;
    contacts: number;
    skipped: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  async function onFile(file: File) {
    setError(null);
    setFileName(file.name);
    setSource(file.name.replace(/\.[^.]+$/, ""));
    let table: string[][] = [];
    try {
      if (/\.xlsx$/i.test(file.name)) {
        const { readSheet } = await import("read-excel-file/browser");
        const data = await readSheet(file);
        table = data.map((r) =>
          r.map((c) =>
            c === null || c === undefined
              ? ""
              : c instanceof Date
                ? c.toISOString().slice(0, 10)
                : String(c),
          ),
        );
      } else {
        const parsed = await new Promise<Papa.ParseResult<string[]>>((resolve, reject) =>
          Papa.parse<string[]>(file, {
            skipEmptyLines: "greedy",
            complete: resolve,
            error: reject,
          }),
        );
        table = parsed.data;
      }
    } catch {
      return setError("errors.importUnreadable");
    }
    const [head, ...body] = table;
    if (!head || body.length === 0) return setError("errors.importEmpty");
    if (body.length > MAX_ROWS) return setError("errors.importTooLarge");
    setHeaders(head.map((h) => String(h)));
    setRows(body.map((r) => head.map((_, i) => String(r[i] ?? "").slice(0, 1000))));
    setMapping(detectColumns(head.map(String)));
    setStep("map");
  }

  const counts = useMemo(() => {
    const c = { new: 0, exists: 0, possible_duplicate: 0, duplicate_in_file: 0, invalid: 0 };
    for (const r of analyzed) c[r.verdict.status]++;
    return c;
  }, [analyzed]);

  function verdictBadge(r: AnalyzedRow) {
    const v = r.verdict;
    switch (v.status) {
      case "new":
        return <Badge variant="success">{t("import.status.new")}</Badge>;
      case "exists":
        return (
          <Badge variant="warning">
            {t("import.status.exists", {
              field: t(`import.match.${v.field}`),
              name: v.existingName,
            })}
          </Badge>
        );
      case "possible_duplicate":
        return (
          <Badge variant="primary">{t("import.status.possible", { name: v.existingName })}</Badge>
        );
      case "duplicate_in_file":
        return (
          <Badge variant="default">
            {t("import.status.inFile", {
              row: v.firstRow + 2,
              field: t(`import.match.${v.field}`),
            })}
          </Badge>
        );
      case "invalid":
        return <Badge variant="destructive">{t("import.status.invalid")}</Badge>;
    }
  }

  if (step === "done" && result) {
    return (
      <div className="grid max-w-xl gap-3">
        <Alert variant="success">{t("import.done", result)}</Alert>
        <div className="flex gap-2">
          <Link href={`/${slug}/companies`} className={buttonVariants()}>
            {t("import.goToCompanies")}
          </Link>
          <Button
            variant="outline"
            onClick={() => {
              setStep("upload");
              setAnalyzed([]);
              setResult(null);
            }}
          >
            {t("import.another")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <FormError error={error} />

      {step === "upload" ? (
        <label className="hover:bg-surface flex max-w-xl cursor-pointer flex-col items-start gap-2 rounded-lg border border-dashed px-6 py-8">
          <span className="inline-flex items-center gap-2 text-[14px] font-medium">
            <FileUp className="size-4" /> {t("import.choose")}
          </span>
          <span className="text-muted-foreground text-[13px]">
            {t("import.formats", { max: MAX_ROWS })}
          </span>
          <input
            type="file"
            accept=".csv,.txt,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            className="sr-only"
            onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
          />
        </label>
      ) : null}

      {step === "map" ? (
        <div className="grid max-w-2xl gap-4">
          <p className="text-muted-foreground text-[13px]">
            {t("import.mapHelp", { file: fileName, rows: rows.length })}
          </p>
          <div className="rounded-md border">
            <Table>
              <THead>
                <TR>
                  <TH>{t("import.column")}</TH>
                  <TH>{t("import.example")}</TH>
                  <TH>{t("import.field")}</TH>
                </TR>
              </THead>
              <TBody>
                {headers.map((h, i) => (
                  <TR key={`${h}-${i}`}>
                    <TD className="font-medium">{h || `#${i + 1}`}</TD>
                    <TD className="text-muted-foreground max-w-48 truncate">{rows[0]?.[i]}</TD>
                    <TD>
                      <NativeSelect
                        aria-label={t("import.field")}
                        value={mapping[i] ?? ""}
                        onChange={(e) => {
                          const next = [...mapping];
                          const value = (e.target.value || null) as ImportField | null;
                          // Un campo solo puede asignarse a una columna.
                          if (value) next.forEach((m, j) => m === value && (next[j] = null));
                          next[i] = value;
                          setMapping(next);
                        }}
                      >
                        <option value="">{t("import.ignore")}</option>
                        {IMPORT_FIELDS.map((f) => (
                          <option key={f} value={f}>
                            {t(`import.fields.${f}`)}
                          </option>
                        ))}
                      </NativeSelect>
                    </TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setStep("upload")}>
              {t("common.back")}
            </Button>
            <Button
              disabled={pending || !mapping.includes("name")}
              onClick={() =>
                start(async () => {
                  setError(null);
                  const r = await analyzeImportRows(slug, { rows, mapping });
                  if (!r.ok) return setError(r.error);
                  setAnalyzed(r.data.rows);
                  setStep("review");
                })
              }
            >
              {t("import.analyze")}
            </Button>
          </div>
          {!mapping.includes("name") ? (
            <p className="text-muted-foreground text-xs">{t("errors.importNeedsName")}</p>
          ) : null}
        </div>
      ) : null}

      {step === "review" ? (
        <div className="grid gap-4">
          <div className="flex flex-wrap gap-2 text-[13px]">
            <Badge variant="success">{t("import.count.new", { n: counts.new })}</Badge>
            <Badge variant="warning">{t("import.count.exists", { n: counts.exists })}</Badge>
            <Badge variant="primary">
              {t("import.count.possible", { n: counts.possible_duplicate })}
            </Badge>
            <Badge>{t("import.count.inFile", { n: counts.duplicate_in_file })}</Badge>
            <Badge variant="destructive">{t("import.count.invalid", { n: counts.invalid })}</Badge>
          </div>
          {counts.exists > 0 ? <Alert variant="warning">{t("import.existsNotice")}</Alert> : null}
          <div className="max-h-[50vh] overflow-auto rounded-md border">
            <Table>
              <THead className="sticky top-0">
                <TR>
                  <TH>#</TH>
                  <TH>{t("fields.companyName")}</TH>
                  <TH>{t("fields.taxId")}</TH>
                  <TH>{t("fields.phone")}</TH>
                  <TH>{t("fields.email")}</TH>
                  <TH>{t("import.result")}</TH>
                </TR>
              </THead>
              <TBody>
                {analyzed.slice(0, 500).map((r) => (
                  <TR key={r.index}>
                    <TD className="text-muted-foreground">{r.index + 2}</TD>
                    <TD className="font-medium">{r.row.name}</TD>
                    <TD>{r.row.tax_id}</TD>
                    <TD>{r.row.phone}</TD>
                    <TD>{r.row.email}</TD>
                    <TD>{verdictBadge(r)}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </div>
          {analyzed.length > 500 ? (
            <p className="text-muted-foreground text-xs">
              {t("import.previewLimited", { n: 500 })}
            </p>
          ) : null}

          <div className="grid max-w-xl gap-3 rounded-md border p-4">
            <Field label={t("fields.source")} htmlFor="imp-source" hint={t("import.sourceHint")}>
              <Input id="imp-source" value={source} onChange={(e) => setSource(e.target.value)} />
            </Field>
            <Field
              label={t("fields.consentBasis")}
              htmlFor="imp-consent"
              hint={t("crm.consentHint")}
            >
              <NativeSelect
                id="imp-consent"
                value={consent}
                onChange={(e) => setConsent(e.target.value)}
              >
                {CONSENT_BASES.map((c) => (
                  <option key={c} value={c}>
                    {t(`consent.${c}`)}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            {counts.possible_duplicate > 0 ? (
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={includePossible}
                  onChange={(e) => setIncludePossible(e.target.checked)}
                />
                {t("import.includePossible", { n: counts.possible_duplicate })}
              </label>
            ) : null}
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setStep("map")}>
              {t("common.back")}
            </Button>
            <Button
              disabled={
                pending ||
                counts.new + (includePossible ? counts.possible_duplicate : 0) === 0 ||
                !source.trim()
              }
              onClick={() =>
                start(async () => {
                  setError(null);
                  const r = await commitImport(slug, {
                    rows,
                    mapping,
                    includePossibleDuplicates: includePossible,
                    source: source.trim(),
                    consentBasis: consent,
                  });
                  if (!r.ok) return setError(r.error);
                  setResult(r.data);
                  setStep("done");
                })
              }
            >
              {t("import.confirm", {
                n: counts.new + (includePossible ? counts.possible_duplicate : 0),
              })}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
