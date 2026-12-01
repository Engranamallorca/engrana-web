"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type Toast = { id: number; message: string; variant: "default" | "error" | "success" };
const ToastCtx = React.createContext<(message: string, variant?: Toast["variant"]) => void>(
  () => {},
);

/** Avisos breves en la esquina, accesibles (aria-live), sin librerías. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const push = React.useCallback((message: string, variant: Toast["variant"] = "default") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, variant }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[60] flex flex-col gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "bg-background pointer-events-auto rounded-md border px-3 py-2 text-[13px] shadow-md",
              t.variant === "error" && "border-destructive/40 text-destructive",
              t.variant === "success" && "border-success/40 text-success",
            )}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  return React.useContext(ToastCtx);
}
