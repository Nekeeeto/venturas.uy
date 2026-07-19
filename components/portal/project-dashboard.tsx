"use client";

import { useEffect, useState } from "react";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

import { MilestoneTimeline } from "@/components/portal/milestone-timeline";
import { NowSection } from "@/components/portal/now-section";
import { ProjectHeader } from "@/components/portal/project-header";
import { UpdatesFeed } from "@/components/portal/updates-feed";
import { createClient } from "@/lib/supabase/client";
import type {
  PortalMilestone,
  PortalProject,
  PortalUpdate,
  ProjectDashboardData,
} from "@/lib/portal/types";

function sortMilestones(items: PortalMilestone[]) {
  return [...items].sort((a, b) => a.sort_order - b.sort_order);
}

function sortUpdates(items: PortalUpdate[]) {
  return [...items].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

function applyMilestoneChange(
  current: PortalMilestone[],
  payload: RealtimePostgresChangesPayload<PortalMilestone>,
) {
  if (payload.eventType === "DELETE") {
    const id = (payload.old as PortalMilestone | undefined)?.id;
    if (!id) return current;
    return current.filter((m) => m.id !== id);
  }

  const row = payload.new as PortalMilestone;
  if (!row?.id) return current;

  const without = current.filter((m) => m.id !== row.id);
  return sortMilestones([...without, row]);
}

function applyUpdateChange(
  current: PortalUpdate[],
  payload: RealtimePostgresChangesPayload<PortalUpdate>,
) {
  if (payload.eventType === "DELETE") {
    const id = (payload.old as PortalUpdate | undefined)?.id;
    if (!id) return current;
    return current.filter((u) => u.id !== id);
  }

  const row = payload.new as PortalUpdate;
  if (!row?.id) return current;

  // Clients only see published updates (RLS); drop if unpublished.
  if (!row.published) {
    return current.filter((u) => u.id !== row.id);
  }

  const without = current.filter((u) => u.id !== row.id);
  return sortUpdates([...without, row]).slice(0, 50);
}

export function ProjectDashboard({ initial }: { initial: ProjectDashboardData }) {
  const [project, setProject] = useState(initial.project);
  const [milestones, setMilestones] = useState(initial.milestones);
  const [updates, setUpdates] = useState(initial.updates);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setProject(initial.project);
    setMilestones(initial.milestones);
    setUpdates(initial.updates);
  }, [initial]);

  useEffect(() => {
    const supabase = createClient();
    const projectId = initial.project.id;

    const channel = supabase
      .channel(`portal-project:${projectId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "milestones",
          filter: `project_id=eq.${projectId}`,
        },
        (payload) => {
          setMilestones((prev) =>
            applyMilestoneChange(
              prev,
              payload as RealtimePostgresChangesPayload<PortalMilestone>,
            ),
          );
        },
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "updates",
          filter: `project_id=eq.${projectId}`,
        },
        (payload) => {
          setUpdates((prev) =>
            applyUpdateChange(
              prev,
              payload as RealtimePostgresChangesPayload<PortalUpdate>,
            ),
          );
        },
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "projects",
          filter: `id=eq.${projectId}`,
        },
        (payload) => {
          const row = payload.new as Partial<PortalProject> | undefined;
          if (!row) return;
          setProject((prev) => ({
            ...prev,
            name: row.name ?? prev.name,
            status: row.status ?? prev.status,
            progress_pct: row.progress_pct ?? prev.progress_pct,
            early_access: row.early_access ?? prev.early_access,
            updated_at: row.updated_at ?? prev.updated_at,
          }));
        },
      )
      .subscribe((status) => {
        setLive(status === "SUBSCRIBED");
      });

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [initial.project.id]);

  const latestUpdate = updates[0] ?? null;

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-end">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
            live ? "text-[var(--secondary)]" : "text-[var(--text-muted)]"
          }`}
          title={live ? "Conectado a Realtime" : "Conectando…"}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              live ? "bg-[var(--secondary)]" : "bg-[var(--outline)]"
            }`}
          />
          {live ? "En vivo" : "Conectando"}
        </span>
      </div>

      <ProjectHeader project={project} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <div className="space-y-10">
          <NowSection milestones={milestones} latestUpdate={latestUpdate} />
          <MilestoneTimeline milestones={milestones} />
        </div>
        <UpdatesFeed updates={updates} milestones={milestones} />
      </div>
    </div>
  );
}
