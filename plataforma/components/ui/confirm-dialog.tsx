"use client";
import * as React from "react";
import { AlertDialog as A } from "radix-ui";
import { buttonVariants } from "./button";
import { cn } from "@/lib/utils";

/** Confirmación obligatoria antes de acciones sensibles. */
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel,
  destructive,
  onConfirm,
  children,
}: {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel: string;
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [pending, startTransition] = React.useTransition();
  return (
    <A.Root open={open} onOpenChange={setOpen}>
      <A.Trigger asChild>{trigger}</A.Trigger>
      <A.Portal>
        <A.Overlay className="fixed inset-0 z-50 bg-black/30" />
        <A.Content className="bg-background fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border p-5 shadow-lg">
          <div className="grid gap-1">
            <A.Title className="text-[15px] font-semibold">{title}</A.Title>
            {description ? (
              <A.Description className="text-muted-foreground text-[13px]">
                {description}
              </A.Description>
            ) : null}
          </div>
          {children}
          <div className="flex justify-end gap-2">
            <A.Cancel className={buttonVariants({ variant: "outline" })}>{cancelLabel}</A.Cancel>
            <button
              type="button"
              disabled={pending}
              className={cn(buttonVariants({ variant: destructive ? "destructive" : "default" }))}
              onClick={() =>
                startTransition(async () => {
                  await onConfirm();
                  setOpen(false);
                })
              }
            >
              {confirmLabel}
            </button>
          </div>
        </A.Content>
      </A.Portal>
    </A.Root>
  );
}
