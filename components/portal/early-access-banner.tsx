export function EarlyAccessBanner() {
  return (
    <div
      role="status"
      className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--outline-variant)] bg-[var(--surface-container)] px-4 py-3 sm:px-5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "linear-gradient(105deg, rgba(123,47,247,0.22) 0%, rgba(200,80,255,0.12) 45%, rgba(255,110,199,0.08) 100%)",
        }}
      />
      <div className="relative flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
        <span className="inline-flex w-fit items-center rounded-[var(--radius-full)] bg-[var(--primary-container)]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[1px] text-[var(--primary)]">
          Acceso anticipado
        </span>
        <p className="text-sm text-[var(--on-surface-variant)]">
          Seguimiento de construcción — la app final aún no está disponible.
          Acá ves el avance en vivo mientras la construimos.
        </p>
      </div>
    </div>
  );
}
