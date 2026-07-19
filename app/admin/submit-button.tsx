"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  pendingLabel,
  className,
  variant = "primary",
}: {
  children: ReactNode;
  pendingLabel?: string;
  className?: string;
  variant?: "primary" | "ghost" | "danger";
}) {
  const { pending } = useFormStatus();

  const base =
    "rounded-[var(--radius-full)] px-4 py-2 text-sm font-semibold transition disabled:opacity-60";
  const styles =
    variant === "primary"
      ? "bg-[var(--primary-container)] text-[var(--on-primary-container)]"
      : variant === "danger"
        ? "border border-[var(--error)]/40 text-[var(--error)]"
        : "border border-[var(--outline-variant)] text-[var(--on-surface-variant)]";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${base} ${styles} ${className ?? ""}`}
    >
      {pending ? (pendingLabel ?? "Guardando…") : children}
    </button>
  );
}
