import Link from "next/link";

import { ProgressRing } from "@/components/portal/progress-ring";
import { projectStatusLabel } from "@/lib/portal/labels";
import type { PortalProject } from "@/lib/portal/types";

export function ProjectCard({ project }: { project: PortalProject }) {
  return (
    <Link
      href={`/portal/${project.id}`}
      className="group flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--outline-variant)] bg-[var(--surface-container)] px-4 py-4 transition hover:border-[var(--primary)]/40 hover:bg-[var(--surface-container-high)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
    >
      <ProgressRing value={project.progress_pct} size={64} stroke={5} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)]">
            {project.name}
          </h2>
          {project.early_access ? (
            <span className="rounded-[var(--radius-full)] bg-[var(--primary-container)]/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--primary)]">
              Anticipado
            </span>
          ) : null}
        </div>
        <p className="mt-1 truncate text-sm text-[var(--text-muted)]">
          {project.organization_name ?? "Organización"}
          {" · "}
          {projectStatusLabel[project.status]}
        </p>
      </div>
      <span
        aria-hidden
        className="text-[var(--outline)] transition group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
      >
        →
      </span>
    </Link>
  );
}
