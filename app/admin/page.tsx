import Link from "next/link";

import {
  createOrganization,
  createProject,
  deleteOrganization,
} from "@/app/admin/actions";
import { ActionForm } from "@/app/admin/form-message";
import { SubmitButton } from "@/app/admin/submit-button";
import { createClient } from "@/lib/supabase/server";

const statusLabel: Record<string, string> = {
  draft: "Borrador",
  active: "Activo",
  paused: "Pausado",
  completed: "Completado",
};

const fieldClass =
  "rounded-[var(--radius-default)] border border-[var(--outline-variant)] bg-[var(--surface-container-low)] px-3 py-2 text-sm text-[var(--on-surface)] outline-none focus:border-[var(--primary)]";

const labelClass = "flex flex-col gap-1.5 text-sm text-[var(--on-surface-variant)]";

export default async function AdminPage() {
  const supabase = await createClient();

  const [{ data: orgs }, { data: projects }] = await Promise.all([
    supabase
      .from("organizations")
      .select("id, name, slug, created_at")
      .order("name"),
    supabase
      .from("projects")
      .select(
        "id, name, status, progress_pct, early_access, organization_id, organizations(name)",
      )
      .order("updated_at", { ascending: false }),
  ]);

  return (
    <main className="flex flex-col gap-12">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
          Proyectos
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Organizaciones, proyectos e invites. Corto y manual.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        {!projects?.length ? (
          <p className="text-sm text-[var(--text-muted)]">
            Todavía no hay proyectos. Creá una org y un proyecto abajo.
          </p>
        ) : (
          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {projects.map((project) => {
              const org = project.organizations as
                | { name: string }
                | { name: string }[]
                | null;
              const orgName = Array.isArray(org) ? org[0]?.name : org?.name;

              return (
                <li key={project.id}>
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className="flex items-center justify-between gap-4 py-4 transition hover:bg-[var(--surface-container-low)]/50"
                  >
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        {project.name}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                        {orgName ?? "Sin org"} ·{" "}
                        {statusLabel[project.status] ?? project.status}
                        {project.early_access ? " · Early access" : ""}
                      </p>
                    </div>
                    <span className="shrink-0 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--primary)]">
                      {project.progress_pct}%
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
            Nueva organización
          </h2>
          <ActionForm
            action={createOrganization}
            submitLabel="Crear org"
            className="mt-3 flex flex-col gap-3"
          >
            <label className={labelClass}>
              Nombre
              <input
                name="name"
                required
                placeholder="Pyro"
                className={fieldClass}
              />
            </label>
            <label className={labelClass}>
              Slug (opcional)
              <input name="slug" placeholder="pyro" className={fieldClass} />
            </label>
          </ActionForm>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
            Nuevo proyecto
          </h2>
          {!orgs?.length ? (
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Primero creá una organización.
            </p>
          ) : (
            <ActionForm
              action={createProject}
              submitLabel="Crear proyecto"
              className="mt-3 flex flex-col gap-3"
            >
              <label className={labelClass}>
                Organización
                <select
                  name="organization_id"
                  required
                  className={fieldClass}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Elegir…
                  </option>
                  {orgs.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Nombre
                <input
                  name="name"
                  required
                  placeholder="App de pedidos"
                  className={fieldClass}
                />
              </label>
            </ActionForm>
          )}
        </div>
      </section>

      {orgs && orgs.length > 0 ? (
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--on-surface-variant)]">
            Organizaciones
          </h2>
          <ul className="mt-3 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {orgs.map((org) => (
              <li
                key={org.id}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <div>
                  <span className="text-[var(--on-surface)]">{org.name}</span>
                  <span className="ml-2 text-[var(--text-muted)]">
                    /{org.slug}
                  </span>
                </div>
                <form action={deleteOrganization}>
                  <input type="hidden" name="id" value={org.id} />
                  <SubmitButton variant="danger" pendingLabel="…">
                    Eliminar
                  </SubmitButton>
                </form>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Eliminar una org borra sus proyectos, hitos e invites (cascade).
          </p>
        </section>
      ) : null}
    </main>
  );
}
