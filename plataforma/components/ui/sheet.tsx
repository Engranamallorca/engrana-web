"use client";
import * as React from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Panel lateral (ficha) que se abre sin cambiar de página. */
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;

export function SheetContent({
  className,
  children,
  closeLabel,
  side = "right",
  ...props
}: React.ComponentProps<typeof D.Content> & { closeLabel: string; side?: "right" | "left" }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-black/20" />
      <D.Content
        className={cn(
          "bg-background fixed inset-y-0 z-50 flex w-full flex-col border-l shadow-lg sm:max-w-lg",
          side === "right" ? "right-0" : "left-0 border-r border-l-0",
          className,
        )}
        {...props}
      >
        {children}
        <D.Close
          className="text-muted-foreground hover:bg-muted absolute top-3 right-3 rounded-sm p-1"
          aria-label={closeLabel}
        >
          <X className="size-4" />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}

export function SheetHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid gap-1 border-b px-5 py-4 pr-10", className)} {...props} />;
}
export function SheetBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex-1 overflow-y-auto px-5 py-4", className)} {...props} />;
}
export function SheetFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex justify-end gap-2 border-t px-5 py-3", className)} {...props} />;
}
export function SheetTitle({ className, ...props }: React.ComponentProps<typeof D.Title>) {
  return <D.Title className={cn("text-[15px] font-semibold", className)} {...props} />;
}
export function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof D.Description>) {
  return (
    <D.Description className={cn("text-muted-foreground text-[13px]", className)} {...props} />
  );
}
