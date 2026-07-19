import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PortalShell } from "@/components/portal/portal-shell";
import { ProjectDashboard } from "@/components/portal/project-dashboard";
import { requireClientOrAdmin } from "@/lib/auth";
import { getProjectDashboard, listAccessibleProjects } from "@/lib/portal/data";

type ProjectPageProps = {
  params: Promise<{ projectId: string }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const data = await getProjectDashboard(projectId);
  if (!data) {
    return { title: "Proyecto · Venturas" };
  }
  return {
    title: `${data.project.name} · Portal · Venturas`,
    description: `Avance de ${data.project.name}: ${data.project.progress_pct}%`,
  };
}

export default async function PortalProjectPage({ params }: ProjectPageProps) {
  const profile = await requireClientOrAdmin();
  const { projectId } = await params;
  const data = await getProjectDashboard(projectId);

  if (!data) {
    notFound();
  }

  const projects = await listAccessibleProjects();
  const showBack = projects.length > 1;

  return (
    <PortalShell profile={profile} backHref={showBack ? "/portal" : undefined}>
      <ProjectDashboard initial={data} />
    </PortalShell>
  );
}
