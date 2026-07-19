import { EmptyState } from "@/components/portal/empty-state";
import { milestoneStatusLabel } from "@/lib/portal/labels";
import type { PortalMilestone } from "@/lib/portal/types";
import type { MilestoneStatus } from "@/lib/supabase/database.types";

const statusDot: Record<MilestoneStatus, string> = {
  done: "bg-[var(--secondary)]",
  in_progress: "bg-[var(--primary)] ring-4 ring-[var(--primary)]/20",
  planned: "bg-[var(--outline-variant)]",
};

const statusText: Record<MilestoneStatus, string> = {
  done: "text-[var(--secondary)]",
  in_progress: "text-[var(--primary)]",
  planned: "text-[var(--text-muted)]",
};

export function MilestoneTimeline({
  milestones,
}: {
  milestones: PortalMilestone[];
}) {
  if (milestones.length === 0) {
    return (
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
          Roadmap
        </h2>
        <div className="mt-3">
          <EmptyState
            title="Todavía no hay hitos"
            description="Cuando definamos las fases del proyecto, van a aparecer acá en orden."
          />
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
        Roadmap
      </h2>
      <ol className="relative mt-4 space-y-0 border-l border-[var(--outline-variant)] pl-6">
        {milestones.map((milestone, index) => (
          <li key={milestone.id} className="relative pb-6 last:pb-0">
            <span
              aria-hidden
              className={`absolute -left-[1.625rem] top-1.5 h-2.5 w-2.5 rounded-full ${statusDot[milestone.status]}`}
            />
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-[11px] font-bold tabular-nums text-[var(--text-muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`text-[11px] font-bold uppercase tracking-[1px] ${statusText[milestone.status]}`}
              >
                {milestoneStatusLabel[milestone.status]}
              </span>
            </div>
            <p className="mt-1 font-medium text-[var(--on-surface)]">
              {milestone.title}
            </p>
            {milestone.description ? (
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {milestone.description}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
