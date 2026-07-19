"use client";

import { useActionState } from "react";

import { sendMagicLink, type LoginState } from "@/app/auth/actions";

const initialState: LoginState = {};

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction, pending] = useActionState(sendMagicLink, initialState);

  return (
    <form action={formAction} className="flex w-full max-w-sm flex-col gap-4">
      <input type="hidden" name="next" value={nextPath} />
      <label className="flex flex-col gap-2 text-sm text-[var(--on-surface-variant)]">
        Email
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="vos@empresa.com"
          className="rounded-[var(--radius-default)] border border-[var(--outline-variant)] bg-[var(--surface-container-low)] px-3 py-2.5 text-[var(--on-surface)] outline-none focus:border-[var(--primary)]"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-[var(--radius-full)] bg-[var(--primary-container)] px-4 py-2.5 text-sm font-semibold text-[var(--on-primary-container)] transition disabled:opacity-60"
      >
        {pending ? "Enviando…" : "Enviar link mágico"}
      </button>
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
    </form>
  );
}
