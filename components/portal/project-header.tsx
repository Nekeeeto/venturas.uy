import { EarlyAccessBanner } from "@/components/portal/early-access-banner";
import { ProgressRing } from "@/components/portal/progress-ring";
import { projectStatusLabel } from "@/lib/portal/labels";
import type { PortalProject } from "@/lib/portal/types";

export function ProjectHeader({ project }: { project: PortalProject }) {
  return (
    <header className="flex flex-col gap-5">
      {project.early_access ? <EarlyAccessBanner /> : null}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {project.organization_name ? (
            <p className="text-xs font-bold uppercase tracking-[1px] text-[var(--text-muted)]">
              {project.organization_name}
            </p>
          ) : null}
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {project.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {project.early_access ? (
              <span className="rounded-[var(--radius-full)] bg-[var(--primary-container)]/30 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[1px] text-[var(--primary)]">
                Acceso anticipado
              </span>
            ) : null}
            <span className="rounded-[var(--radius-full)] border border-[var(--outline-variant)] px-2.5 py-1 text-[11px] font-medium text-[var(--on-surface-variant)]">
              {projectStatusLabel[project.status]}
            </span>
          </div>
        </div>
        <ProgressRing value={project.progress_pct} />
      </div>
    </header>
  );
}
