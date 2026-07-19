import { createClient } from "@/lib/supabase/server";
import type {
  PortalMilestone,
  PortalProject,
  PortalUpdate,
  ProjectDashboardData,
} from "@/lib/portal/types";

export async function listAccessibleProjects(): Promise<PortalProject[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, name, status, progress_pct, early_access, organization_id, updated_at, organizations(name)",
    )
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("listAccessibleProjects", error.message);
    return [];
  }

  return (data ?? []).map((row) => {
    const org = row.organizations as { name: string } | null;
    return {
      id: row.id,
      name: row.name,
      status: row.status,
      progress_pct: row.progress_pct,
      early_access: row.early_access,
      organization_id: row.organization_id,
      organization_name: org?.name ?? null,
      updated_at: row.updated_at,
    };
  });
}

export async function getProjectDashboard(
  projectId: string,
): Promise<ProjectDashboardData | null> {
  const supabase = await createClient();

  const { data: projectRow, error: projectError } = await supabase
    .from("projects")
    .select(
      "id, name, status, progress_pct, early_access, organization_id, updated_at, organizations(name)",
    )
    .eq("id", projectId)
    .maybeSingle();

  if (projectError || !projectRow) {
    if (projectError) {
      console.error("getProjectDashboard project", projectError.message);
    }
    return null;
  }

  const [{ data: milestones, error: milestonesError }, { data: updates, error: updatesError }] =
    await Promise.all([
      supabase
        .from("milestones")
        .select(
          "id, project_id, title, description, status, sort_order, updated_at",
        )
        .eq("project_id", projectId)
        .order("sort_order", { ascending: true }),
      supabase
        .from("updates")
        .select("id, project_id, milestone_id, body, published, created_at")
        .eq("project_id", projectId)
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(50),
    ]);

  if (milestonesError) {
    console.error("getProjectDashboard milestones", milestonesError.message);
  }
  if (updatesError) {
    console.error("getProjectDashboard updates", updatesError.message);
  }

  const org = projectRow.organizations as { name: string } | null;

  const project: PortalProject = {
    id: projectRow.id,
    name: projectRow.name,
    status: projectRow.status,
    progress_pct: projectRow.progress_pct,
    early_access: projectRow.early_access,
    organization_id: projectRow.organization_id,
    organization_name: org?.name ?? null,
    updated_at: projectRow.updated_at,
  };

  return {
    project,
    milestones: (milestones ?? []) as PortalMilestone[],
    updates: (updates ?? []) as PortalUpdate[],
  };
}
