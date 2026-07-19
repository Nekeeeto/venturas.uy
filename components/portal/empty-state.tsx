export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--outline-variant)] bg-[var(--surface-container-low)]/60 px-5 py-8 text-center">
      <p className="text-sm font-medium text-[var(--on-surface)]">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
        {description}
      </p>
    </div>
  );
}
