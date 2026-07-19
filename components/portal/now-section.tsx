import { EmptyState } from "@/components/portal/empty-state";
import { formatPortalDate, milestoneStatusLabel } from "@/lib/portal/labels";
import type { PortalMilestone, PortalUpdate } from "@/lib/portal/types";

export function NowSection({
  milestones,
  latestUpdate,
}: {
  milestones: PortalMilestone[];
  latestUpdate: PortalUpdate | null;
}) {
  const inProgress = milestones.filter((m) => m.status === "in_progress");

  if (inProgress.length === 0 && !latestUpdate) {
    return (
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
          Ahora
        </h2>
        <div className="mt-3">
          <EmptyState
            title="Nada en curso por el momento"
            description="Cuando arranque la próxima fase, vas a ver acá qué estamos trabajando."
          />
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
        Ahora
      </h2>
      <div className="mt-3 space-y-3">
        {inProgress.map((milestone) => (
          <div
            key={milestone.id}
            className="rounded-[var(--radius-lg)] border border-[var(--primary)]/25 bg-[var(--surface-container)] px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[1px] text-[var(--primary)]">
                {milestoneStatusLabel.in_progress}
              </span>
            </div>
            <p className="mt-2 font-medium text-[var(--on-surface)]">
              {milestone.title}
            </p>
            {milestone.description ? (
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {milestone.description}
              </p>
            ) : null}
          </div>
        ))}

        {latestUpdate ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--outline-variant)] bg-[var(--surface-container-low)] px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-[1px] text-[var(--text-muted)]">
              Última actualización
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--on-surface)]">
              {latestUpdate.body}
            </p>
            <time
              dateTime={latestUpdate.created_at}
              className="mt-2 block text-xs text-[var(--text-muted)]"
            >
              {formatPortalDate(latestUpdate.created_at)}
            </time>
          </div>
        ) : null}
      </div>
    </section>
  );
}
