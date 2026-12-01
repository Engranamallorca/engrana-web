"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Eye, Lock, LockOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Field, Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import {
  adminApplyCoupon,
  adminChangeSeats,
  adminGrantTrial,
  adminSetLocked,
  adminSetModuleManual,
} from "@/lib/actions/admin";
import { enterSupportMode } from "@/lib/actions/support";

function useRun() {
  const t = useTranslations();
  const toast = useToast();
  return async (p: Promise<{ ok: true } | { ok: false; error: string }>) => {
    const r = await p;
    toast(
      r.ok ? t("common.done") : t.has(r.error) ? t(r.error) : t("errors.unexpected"),
      r.ok ? "success" : "error",
    );
  };
}

export function ModuleRowActions({
  orgId,
  moduleKey,
  moduleName,
  enabled,
  source,
  seats,
}: {
  orgId: string;
  moduleKey: string;
  moduleName: string;
  enabled: boolean;
  source: "stripe" | "manual" | null;
  seats: number;
}) {
  const t = useTranslations();
  const run = useRun();
  const [newSeats, setNewSeats] = useState(seats || 1);
  const [trialDays, setTrialDays] = useState(14);
  const stripeManaged = source === "stripe" && enabled;

  return (
    <div className="flex flex-wrap justify-end gap-1.5">
      {!stripeManaged ? (
        <ConfirmDialog
          trigger={
            <Button size="sm" variant={enabled ? "outline" : "default"}>
              {enabled ? t("admin.actions.deactivate") : t("admin.actions.activate")}
            </Button>
          }
          title={
            enabled
              ? t("admin.actions.deactivateTitle", { module: moduleName })
              : t("admin.actions.activateTitle", { module: moduleName })
          }
          description={t("admin.actions.manualNote")}
          confirmLabel={t("common.confirm")}
          cancelLabel={t("common.cancel")}
          destructive={enabled}
          onConfirm={() => run(adminSetModuleManual(orgId, moduleKey, !enabled, newSeats))}
        >
          {!enabled ? (
            <Field label={t("billing.seats")} htmlFor={`act-${moduleKey}`}>
              <Input
                id={`act-${moduleKey}`}
                type="number"
                min={1}
                value={newSeats}
                onChange={(e) => setNewSeats(Number(e.target.value) || 1)}
                className="w-28"
              />
            </Field>
          ) : null}
        </ConfirmDialog>
      ) : null}
      {!stripeManaged ? (
        <ConfirmDialog
          trigger={
            <Button size="sm" variant="outline">
              {t("admin.actions.trial")}
            </Button>
          }
          title={t("admin.actions.trialTitle", { module: moduleName })}
          confirmLabel={t("common.confirm")}
          cancelLabel={t("common.cancel")}
          onConfirm={() => run(adminGrantTrial(orgId, moduleKey, trialDays, newSeats))}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("admin.actions.days")} htmlFor={`trial-${moduleKey}`}>
              <Input
                id={`trial-${moduleKey}`}
                type="number"
                min={1}
                max={365}
                value={trialDays}
                onChange={(e) => setTrialDays(Number(e.target.value) || 1)}
              />
            </Field>
            <Field label={t("billing.seats")} htmlFor={`trial-seats-${moduleKey}`}>
              <Input
                id={`trial-seats-${moduleKey}`}
                type="number"
                min={1}
                value={newSeats}
                onChange={(e) => setNewSeats(Number(e.target.value) || 1)}
              />
            </Field>
          </div>
        </ConfirmDialog>
      ) : null}
      {enabled ? (
        <ConfirmDialog
          trigger={
            <Button size="sm" variant="outline">
              {t("admin.actions.seats")}
            </Button>
          }
          title={t("admin.actions.seatsTitle", { module: moduleName })}
          description={source === "stripe" ? t("admin.actions.seatsStripeNote") : undefined}
          confirmLabel={t("common.confirm")}
          cancelLabel={t("common.cancel")}
          onConfirm={() => run(adminChangeSeats(orgId, moduleKey, newSeats))}
        >
          <Field label={t("billing.seats")} htmlFor={`seats-${moduleKey}`}>
            <Input
              id={`seats-${moduleKey}`}
              type="number"
              min={1}
              value={newSeats}
              onChange={(e) => setNewSeats(Number(e.target.value) || 1)}
              className="w-28"
            />
          </Field>
        </ConfirmDialog>
      ) : null}
    </div>
  );
}

export function CustomerHeaderActions({
  orgId,
  orgName,
  locked,
  hasSubscription,
  stripeUrl,
}: {
  orgId: string;
  orgName: string;
  locked: boolean;
  hasSubscription: boolean;
  stripeUrl: string | null;
}) {
  const t = useTranslations();
  const run = useRun();
  const [coupon, setCoupon] = useState("");
  return (
    <div className="flex flex-wrap gap-2">
      <ConfirmDialog
        trigger={
          <Button variant="outline">
            <Eye /> {t("admin.actions.impersonate")}
          </Button>
        }
        title={t("admin.actions.impersonateTitle", { org: orgName })}
        description={t("admin.actions.impersonateNote")}
        confirmLabel={t("admin.actions.impersonate")}
        cancelLabel={t("common.cancel")}
        onConfirm={() => enterSupportMode(orgId)}
      />
      {stripeUrl ? (
        <a
          href={stripeUrl}
          target="_blank"
          rel="noreferrer"
          className="border-input hover:bg-muted inline-flex h-8 items-center rounded-md border px-3 text-[13px] font-medium"
        >
          {t("admin.actions.openStripe")}
        </a>
      ) : null}
      {hasSubscription ? (
        <ConfirmDialog
          trigger={<Button variant="outline">{t("admin.actions.coupon")}</Button>}
          title={t("admin.actions.couponTitle", { org: orgName })}
          confirmLabel={t("common.confirm")}
          cancelLabel={t("common.cancel")}
          onConfirm={() => run(adminApplyCoupon(orgId, coupon))}
        >
          <Field label={t("admin.actions.couponId")} htmlFor="coupon">
            <Input
              id="coupon"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="SUMMER25"
            />
          </Field>
        </ConfirmDialog>
      ) : null}
      <ConfirmDialog
        trigger={
          <Button
            variant={locked ? "default" : "outline"}
            className={locked ? "" : "text-destructive"}
          >
            {locked ? <LockOpen /> : <Lock />}{" "}
            {locked ? t("admin.actions.unlock") : t("admin.actions.lock")}
          </Button>
        }
        title={
          locked
            ? t("admin.actions.unlockTitle", { org: orgName })
            : t("admin.actions.lockTitle", { org: orgName })
        }
        description={locked ? t("admin.actions.unlockNote") : t("admin.actions.lockNote")}
        confirmLabel={t("common.confirm")}
        cancelLabel={t("common.cancel")}
        destructive={!locked}
        onConfirm={() => run(adminSetLocked(orgId, !locked))}
      />
    </div>
  );
}
