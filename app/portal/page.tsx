import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { EmptyState } from "@/components/portal/empty-state";
import { PortalShell } from "@/components/portal/portal-shell";
import { ProjectCard } from "@/components/portal/project-card";
import { requireClientOrAdmin } from "@/lib/auth";
import { listAccessibleProjects } from "@/lib/portal/data";

export const metadata: Metadata = {
  title: "Portal · Venturas",
  description: "Seguimiento en vivo del avance de tu proyecto.",
};

export default async function PortalPage() {
  const profile = await requireClientOrAdmin();
  const projects = await listAccessibleProjects();

  if (projects.length === 1) {
    redirect(`/portal/${projects[0].id}`);
  }

  return (
    <PortalShell profile={profile}>
      <div>
        <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)] sm:hidden">
          Venturas
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:mt-0 sm:text-3xl">
          Tus proyectos
        </h1>
        <p className="mt-2 max-w-lg text-sm text-[var(--text-muted)]">
          Elegí un proyecto para ver el progreso, hitos y actualizaciones en
          vivo.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Todavía no tenés proyectos"
            description="Cuando Venturas te invite a una organización, tus proyectos van a aparecer acá."
          />
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </PortalShell>
  );
}
