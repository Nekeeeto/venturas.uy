import Link from "next/link";
import type { ReactNode } from "react";

import { signOut } from "@/app/auth/actions";
import type { Profile } from "@/lib/auth";

export function PortalShell({
  profile,
  children,
  backHref,
}: {
  profile: Profile;
  children: ReactNode;
  backHref?: string;
}) {
  return (
    <div className="relative min-h-screen bg-[var(--background-deep)] text-[var(--on-surface)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-50"
        style={{
          background:
            "radial-gradient(700px 280px at 50% -10%, rgba(123,47,247,0.28), transparent 70%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-3xl px-5 pb-16 pt-8 sm:px-6 lg:max-w-5xl">
        <div className="mb-10 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {backHref ? (
              <Link
                href={backHref}
                className="text-sm text-[var(--on-surface-variant)] transition hover:text-[var(--primary)]"
              >
                ← Proyectos
              </Link>
            ) : (
              <Link
                href="/portal"
                className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--text-primary)]"
              >
                Venturas
              </Link>
            )}
          </div>
          <div className="flex items-center gap-3">
            <p className="hidden truncate text-xs text-[var(--text-muted)] sm:block sm:max-w-[200px]">
              {profile.email}
            </p>
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-[var(--radius-full)] border border-[var(--outline-variant)] px-3 py-1.5 text-xs text-[var(--on-surface-variant)] transition hover:border-[var(--outline)] hover:text-[var(--on-surface)]"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
