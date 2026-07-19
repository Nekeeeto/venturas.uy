import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { signOut } from "@/app/auth/actions";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin · Venturas",
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const profile = await requireAdmin();

  return (
    <div className="min-h-screen bg-[var(--background-deep)] text-[var(--on-surface)]">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--surface-container-lowest)]/80 backdrop-blur-[var(--blur-nav)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--text-primary)]"
            >
              Venturas Admin
            </Link>
            <nav className="flex gap-4 text-sm text-[var(--on-surface-variant)]">
              <Link href="/admin" className="hover:text-[var(--primary)]">
                Proyectos
              </Link>
              <Link href="/portal" className="hover:text-[var(--primary)]">
                Ver portal
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-[var(--text-muted)] sm:inline">
              {profile.email}
            </span>
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-[var(--radius-full)] border border-[var(--outline-variant)] px-3 py-1.5 text-[var(--on-surface-variant)] hover:border-[var(--primary)]"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-6 py-10">{children}</div>
    </div>
  );
}
