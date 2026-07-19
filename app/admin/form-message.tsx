"use client";

import { useActionState, type ReactNode } from "react";

import type { ActionState } from "@/app/admin/actions";
import { SubmitButton } from "@/app/admin/submit-button";

export function ActionForm({
  action,
  children,
  className,
  submitLabel,
  pendingLabel,
  submitVariant = "primary",
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children: ReactNode;
  className?: string;
  submitLabel: string;
  pendingLabel?: string;
  submitVariant?: "primary" | "ghost" | "danger";
}) {
  const [state, formAction] = useActionState(action, {} as ActionState);

  return (
    <form action={formAction} className={className}>
      {children}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <SubmitButton variant={submitVariant} pendingLabel={pendingLabel}>
          {submitLabel}
        </SubmitButton>
        {state.error ? (
          <p className="text-sm text-[var(--error)]" role="alert">
            {state.error}
          </p>
        ) : null}
        {state.success ? (
          <p className="text-sm text-[var(--secondary)]" role="status">
            {state.success}
          </p>
        ) : null}
      </div>
    </form>
  );
}
