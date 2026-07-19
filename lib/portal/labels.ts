import type {
  MilestoneStatus,
  ProjectStatus,
} from "@/lib/supabase/database.types";

export const milestoneStatusLabel: Record<MilestoneStatus, string> = {
  planned: "Próximo",
  in_progress: "En curso",
  done: "Completado",
};

export const projectStatusLabel: Record<ProjectStatus, string> = {
  draft: "Borrador",
  active: "Activo",
  paused: "Pausado",
  completed: "Completado",
};

export function formatPortalDate(iso: string) {
  return new Intl.DateTimeFormat("es-UY", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}
