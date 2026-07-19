import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createMilestone,
  createUpdate,
  deleteMilestone,
  deleteProject,
  deleteUpdate,
  inviteClient,
  revokeInvite,
  toggleUpdatePublished,
  updateMilestone,
  updateProject,
} from "@/app/admin/actions";
import { ActionForm } from "@/app/admin/form-message";
import { SubmitButton } from "@/app/admin/submit-button";
import { createClient } from "@/lib/supabase/server";

const fieldClass =
  "rounded-[var(--radius-default)] border border-[var(--outline-variant)] bg-[var(--surface-container-low)] px-3 py-2 text-sm text-[var(--on-surface)] outline-none focus:border-[var(--primary)]";

const labelClass = "flex flex-col gap-1.5 text-sm text-[var(--on-surface-variant)]";

const milestoneStatusLabel: Record<string, string> = {
  planned: "Planificado",
  in_progress: "En curso",
  done: "Hecho",
};

const inviteStatusLabel: Record<string, string> = {
  pending: "Pendiente",
  accepted: "Aceptado",
  revoked: "Revocado",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("name")
    .eq("id", id)
    .maybeSingle();

  return {
    title: data ? `${data.name} · Admin` : "Proyecto · Admin",
  };
}

export default async function AdminProjectPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: project } = await supabase
    .from("projects")
    .select(
      "id, name, status, progress_pct, early_access, organization_id, organizations(id, name)",
    )
    .eq("id", id)
    .maybeSingle();

  if (!project) notFound();

  const org = project.organizations as
    | { id: string; name: string }
    | { id: string; name: string }[]
    | null;
  const organization = Array.isArray(org) ? org[0] : org;
  const organizationId = organization?.id ?? project.organization_id;

  const [
    { data: milestones },
    { data: updates },
    { data: invites },
  ] = await Promise.all([
    supabase
      .from("milestones")
      .select("id, title, description, status, sort_order")
      .eq("project_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("updates")
      .select("id, body, published, milestone_id, created_at")
      .eq("project_id", id)
      .order("created_at", { ascending: false })
      .limit(30),
    supabase
      .from("invites")
      .select("id, email, status, created_at")
      .eq("organization_id", organizationId)
      .order("created_at", { ascending: false }),
  ]);

  return (
    <main className="flex flex-col gap-12">
      <div>
        <Link
          href="/admin"
          className="text-sm text-[var(--on-surface-variant)] hover:text-[var(--primary)]"
        >
          ← Proyectos
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--text-muted)]">
              {organization?.name ?? "Organización"}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
              {project.name}
            </h1>
          </div>
          <p className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--primary)]">
            {project.progress_pct}%
          </p>
        </div>
      </div>

      {/* Project settings */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
          Proyecto
        </h2>
        <ActionForm
          action={updateProject}
          submitLabel="Guardar"
          className="mt-3 grid gap-3 sm:grid-cols-2"
        >
          <input type="hidden" name="id" value={project.id} />
          <label className={labelClass}>
            Nombre
            <input
              name="name"
              required
              defaultValue={project.name}
              className={fieldClass}
            />
          </label>
          <label className={labelClass}>
            Estado
            <select
              name="status"
              defaultValue={project.status}
              className={fieldClass}
            >
              <option value="draft">Borrador</option>
              <option value="active">Activo</option>
              <option value="paused">Pausado</option>
              <option value="completed">Completado</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)] sm:col-span-2">
            <input
              type="checkbox"
              name="early_access"
              value="on"
              defaultChecked={project.early_access}
              className="accent-[var(--primary-container)]"
            />
            Early access (visible en portal)
          </label>
        </ActionForm>
        <form action={deleteProject} className="mt-4">
          <input type="hidden" name="id" value={project.id} />
          <SubmitButton variant="danger" pendingLabel="Eliminando…">
            Eliminar proyecto
          </SubmitButton>
        </form>
      </section>

      {/* Milestones */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
          Hitos
        </h2>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          El % se recalcula solo cuando cambiás estados (trigger en DB).
        </p>

        <ul className="mt-4 flex flex-col gap-4">
          {(milestones ?? []).map((m) => (
            <li
              key={m.id}
              className="border-t border-[var(--border-subtle)] pt-4 first:border-t-0 first:pt-0"
            >
              <ActionForm
                action={updateMilestone}
                submitLabel="Guardar hito"
                submitVariant="ghost"
                className="grid gap-2 sm:grid-cols-[1fr_auto_auto]"
              >
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="project_id" value={id} />
                <input type="hidden" name="sort_order" value={m.sort_order} />
                <label className={labelClass}>
                  Título
                  <input
                    name="title"
                    required
                    defaultValue={m.title}
                    className={fieldClass}
                  />
                </label>
                <label className={labelClass}>
                  Estado
                  <select
                    name="status"
                    defaultValue={m.status}
                    className={fieldClass}
                  >
                    <option value="planned">Planificado</option>
                    <option value="in_progress">En curso</option>
                    <option value="done">Hecho</option>
                  </select>
                </label>
                <label className={`${labelClass} sm:col-span-3`}>
                  Descripción
                  <input
                    name="description"
                    defaultValue={m.description ?? ""}
                    className={fieldClass}
                  />
                </label>
              </ActionForm>
              <form action={deleteMilestone} className="mt-2">
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="project_id" value={id} />
                <SubmitButton variant="danger" pendingLabel="…">
                  Eliminar
                </SubmitButton>
              </form>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="text-sm font-medium text-[var(--on-surface)]">
            Agregar hito
          </h3>
          <ActionForm
            action={createMilestone}
            submitLabel="Agregar"
            className="mt-3 grid gap-3 sm:grid-cols-2"
          >
            <input type="hidden" name="project_id" value={id} />
            <label className={labelClass}>
              Título
              <input
                name="title"
                required
                placeholder="Build MVP"
                className={fieldClass}
              />
            </label>
            <label className={labelClass}>
              Estado
              <select name="status" defaultValue="planned" className={fieldClass}>
                <option value="planned">Planificado</option>
                <option value="in_progress">En curso</option>
                <option value="done">Hecho</option>
              </select>
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              Descripción (opcional)
              <input
                name="description"
                placeholder="Qué incluye esta fase"
                className={fieldClass}
              />
            </label>
          </ActionForm>
        </div>
      </section>

      {/* Updates */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
          Actualizaciones
        </h2>
        <ActionForm
          action={createUpdate}
          submitLabel="Publicar"
          className="mt-3 flex flex-col gap-3"
        >
          <input type="hidden" name="project_id" value={id} />
          <label className={labelClass}>
            Qué contamos hoy
            <textarea
              name="body"
              required
              rows={3}
              placeholder="Hoy avanzamos en…"
              className={`${fieldClass} resize-y`}
            />
          </label>
          <label className={labelClass}>
            Hito (opcional)
            <select name="milestone_id" defaultValue="" className={fieldClass}>
              <option value="">Sin hito</option>
              {(milestones ?? []).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title} ({milestoneStatusLabel[m.status] ?? m.status})
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
            <input
              type="checkbox"
              name="published"
              defaultChecked
              value="on"
              className="accent-[var(--primary-container)]"
            />
            Publicar ahora (visible en portal)
          </label>
        </ActionForm>

        <ul className="mt-6 flex flex-col gap-4">
          {(updates ?? []).length === 0 ? (
            <li className="text-sm text-[var(--text-muted)]">
              Sin updates todavía.
            </li>
          ) : (
            (updates ?? []).map((u) => (
              <li
                key={u.id}
                className="border-t border-[var(--border-subtle)] pt-4 first:border-t-0 first:pt-0"
              >
                <p className="text-sm text-[var(--on-surface)] whitespace-pre-wrap">
                  {u.body}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {new Date(u.created_at).toLocaleString("es-UY", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                  {" · "}
                  {u.published ? "Publicada" : "Borrador"}
                </p>
                <div className="mt-2 flex gap-2">
                  <form action={toggleUpdatePublished}>
                    <input type="hidden" name="id" value={u.id} />
                    <input type="hidden" name="project_id" value={id} />
                    <input
                      type="hidden"
                      name="published"
                      value={u.published ? "true" : "false"}
                    />
                    <SubmitButton variant="ghost" pendingLabel="…">
                      {u.published ? "Despublicar" : "Publicar"}
                    </SubmitButton>
                  </form>
                  <form action={deleteUpdate}>
                    <input type="hidden" name="id" value={u.id} />
                    <input type="hidden" name="project_id" value={id} />
                    <SubmitButton variant="danger" pendingLabel="…">
                      Eliminar
                    </SubmitButton>
                  </form>
                </div>
              </li>
            ))
          )}
        </ul>
      </section>

      {/* Invites */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
          Invitar cliente
        </h2>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Se guarda en <code className="text-[var(--on-surface)]">invites</code>{" "}
          y se envía magic link a /portal.
        </p>
        <ActionForm
          action={inviteClient}
          submitLabel="Invitar"
          pendingLabel="Enviando…"
          className="mt-3 flex flex-col gap-3 sm:max-w-md"
        >
          <input type="hidden" name="organization_id" value={organizationId} />
          <input type="hidden" name="project_id" value={id} />
          <label className={labelClass}>
            Email
            <input
              type="email"
              name="email"
              required
              placeholder="cliente@empresa.com"
              className={fieldClass}
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
            <input
              type="checkbox"
              name="send_link"
              defaultChecked
              value="on"
              className="accent-[var(--primary-container)]"
            />
            Enviar magic link
          </label>
        </ActionForm>

        <ul className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {(invites ?? []).length === 0 ? (
            <li className="py-3 text-sm text-[var(--text-muted)]">
              Sin invites aún.
            </li>
          ) : (
            (invites ?? []).map((inv) => (
              <li
                key={inv.id}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <div>
                  <span className="text-[var(--on-surface)]">{inv.email}</span>
                  <span className="ml-2 text-[var(--text-muted)]">
                    {inviteStatusLabel[inv.status] ?? inv.status}
                  </span>
                </div>
                {inv.status === "pending" ? (
                  <form action={revokeInvite}>
                    <input type="hidden" name="id" value={inv.id} />
                    <input type="hidden" name="project_id" value={id} />
                    <SubmitButton variant="ghost" pendingLabel="…">
                      Revocar
                    </SubmitButton>
                  </form>
                ) : null}
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}
