import type {
  MilestoneStatus,
  ProjectStatus,
} from "@/lib/supabase/database.types";

export type PortalProject = {
  id: string;
  name: string;
  status: ProjectStatus;
  progress_pct: number;
  early_access: boolean;
  organization_id: string;
  organization_name: string | null;
  updated_at: string;
};

export type PortalMilestone = {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: MilestoneStatus;
  sort_order: number;
  updated_at: string;
};

export type PortalUpdate = {
  id: string;
  project_id: string;
  milestone_id: string | null;
  body: string;
  published: boolean;
  created_at: string;
};

export type ProjectDashboardData = {
  project: PortalProject;
  milestones: PortalMilestone[];
  updates: PortalUpdate[];
};
