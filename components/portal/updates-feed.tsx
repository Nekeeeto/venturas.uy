import { EmptyState } from "@/components/portal/empty-state";
import { formatPortalDate } from "@/lib/portal/labels";
import type { PortalMilestone, PortalUpdate } from "@/lib/portal/types";

export function UpdatesFeed({
  updates,
  milestones,
}: {
  updates: PortalUpdate[];
  milestones: PortalMilestone[];
}) {
  const titleById = new Map(milestones.map((m) => [m.id, m.title]));

  if (updates.length === 0) {
    return (
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
          Actualizaciones
        </h2>
        <div className="mt-3">
          <EmptyState
            title="Aún no hay actualizaciones"
            description="Te avisamos cuando arranque la próxima fase o haya novedades del build."
          />
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
        Actualizaciones
      </h2>
      <ul className="mt-3 space-y-3">
        {updates.map((update) => {
          const milestoneTitle = update.milestone_id
            ? titleById.get(update.milestone_id)
            : null;

          return (
            <li
              key={update.id}
              className="rounded-[var(--radius-lg)] border border-[var(--outline-variant)] bg-[var(--surface-container)] px-4 py-3"
            >
              {milestoneTitle ? (
                <p className="text-[11px] font-bold uppercase tracking-[1px] text-[var(--primary)]">
                  {milestoneTitle}
                </p>
              ) : null}
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--on-surface)]">
                {update.body}
              </p>
              <time
                dateTime={update.created_at}
                className="mt-2 block text-xs text-[var(--text-muted)]"
              >
                {formatPortalDate(update.created_at)}
              </time>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
