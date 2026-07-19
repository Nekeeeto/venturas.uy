import Link from "next/link";

export default function PortalProjectNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--background-deep)] px-6 text-center text-[var(--on-surface)]">
      <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
        Venturas
      </p>
      <h1 className="mt-6 text-2xl font-semibold">Proyecto no encontrado</h1>
      <p className="mt-2 max-w-sm text-sm text-[var(--text-muted)]">
        No existe o no tenés acceso. Si creés que es un error, pedile a Venturas
        que revise tu invite.
      </p>
      <Link
        href="/portal"
        className="mt-8 rounded-[var(--radius-full)] bg-[var(--primary-container)] px-4 py-2.5 text-sm font-semibold text-[var(--on-primary-container)]"
      >
        Volver al portal
      </Link>
    </main>
  );
}
