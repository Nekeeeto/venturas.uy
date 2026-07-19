"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type {
  MilestoneStatus,
  ProjectStatus,
} from "@/lib/supabase/database.types";

export type ActionState = {
  error?: string;
  success?: string;
};

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function siteUrlFromHeaders(headerStore: Headers) {
  const origin = headerStore.get("origin");
  if (origin) return origin;

  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const proto = headerStore.get("x-forwarded-proto") ?? "http";
  if (host) return `${proto}://${host}`;

  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

function revalidateAdmin(projectId?: string) {
  revalidatePath("/admin");
  if (projectId) revalidatePath(`/admin/projects/${projectId}`);
}

// ---------------------------------------------------------------------------
// Organizations
// ---------------------------------------------------------------------------

export async function createOrganization(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Ingresá un nombre." };

  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugInput || name);
  if (!slug) return { error: "Slug inválido." };

  const supabase = await createClient();
  const { error } = await supabase.from("organizations").insert({ name, slug });

  if (error) {
    if (error.code === "23505") return { error: "Ese slug ya existe." };
    return { error: error.message };
  }

  revalidateAdmin();
  return { success: "Organización creada." };
}

export async function deleteOrganization(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase.from("organizations").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidateAdmin();
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export async function createProject(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const organizationId = String(formData.get("organization_id") ?? "");
  if (!name || !organizationId) {
    return { error: "Nombre y organización son obligatorios." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .insert({
      name,
      organization_id: organizationId,
      status: "active",
      early_access: true,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidateAdmin();
  redirect(`/admin/projects/${data.id}`);
}

export async function updateProject(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const status = String(formData.get("status") ?? "") as ProjectStatus;
  const earlyAccess = formData.get("early_access") === "on";

  if (!id || !name) return { error: "Datos incompletos." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("projects")
    .update({
      name,
      status,
      early_access: earlyAccess,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidateAdmin(id);
  return { success: "Proyecto actualizado." };
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidateAdmin();
  redirect("/admin");
}

// ---------------------------------------------------------------------------
// Milestones (progress_pct refreshed by DB trigger)
// ---------------------------------------------------------------------------

export async function createMilestone(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const projectId = String(formData.get("project_id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const status = (String(formData.get("status") ?? "planned") ||
    "planned") as MilestoneStatus;

  if (!projectId || !title) return { error: "Título obligatorio." };

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("milestones")
    .select("sort_order")
    .eq("project_id", projectId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const sortOrder = (existing?.sort_order ?? 0) + 1;

  const { error } = await supabase.from("milestones").insert({
    project_id: projectId,
    title,
    description,
    status,
    sort_order: sortOrder,
  });

  if (error) return { error: error.message };

  revalidateAdmin(projectId);
  return { success: "Hito creado." };
}

export async function updateMilestone(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("project_id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const status = String(formData.get("status") ?? "") as MilestoneStatus;
  const sortOrder = Number(formData.get("sort_order") ?? 0);

  if (!id || !projectId || !title) return { error: "Datos incompletos." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("milestones")
    .update({
      title,
      description,
      status,
      sort_order: Number.isFinite(sortOrder) ? sortOrder : 0,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidateAdmin(projectId);
  return { success: "Hito actualizado." };
}

export async function deleteMilestone(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("project_id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase.from("milestones").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidateAdmin(projectId || undefined);
}

// ---------------------------------------------------------------------------
// Updates
// ---------------------------------------------------------------------------

export async function createUpdate(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const profile = await requireAdmin();
  const projectId = String(formData.get("project_id") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  const milestoneId = String(formData.get("milestone_id") ?? "") || null;
  const published = formData.get("published") === "on";

  if (!projectId || !body) return { error: "Escribí una actualización." };

  const supabase = await createClient();
  const { error } = await supabase.from("updates").insert({
    project_id: projectId,
    body,
    milestone_id: milestoneId,
    published,
    created_by: profile.id,
  });

  if (error) return { error: error.message };

  revalidateAdmin(projectId);
  return { success: published ? "Update publicada." : "Update guardada (borrador)." };
}

export async function toggleUpdatePublished(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("project_id") ?? "");
  const published = formData.get("published") === "true";

  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("updates")
    .update({ published: !published })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidateAdmin(projectId || undefined);
}

export async function deleteUpdate(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("project_id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase.from("updates").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidateAdmin(projectId || undefined);
}

// ---------------------------------------------------------------------------
// Invites
// ---------------------------------------------------------------------------

export async function inviteClient(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const profile = await requireAdmin();
  const organizationId = String(formData.get("organization_id") ?? "");
  const projectId = String(formData.get("project_id") ?? "");
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const sendLink = formData.get("send_link") === "on";

  if (!organizationId || !email || !email.includes("@")) {
    return { error: "Email válido obligatorio." };
  }

  const supabase = await createClient();

  const { data: invite, error: inviteError } = await supabase
    .from("invites")
    .upsert(
      {
        organization_id: organizationId,
        email,
        status: "pending",
        invited_by: profile.id,
        accepted_at: null,
      },
      { onConflict: "organization_id,email" },
    )
    .select("id")
    .single();

  if (inviteError) return { error: inviteError.message };

  // Existing user: attach membership immediately
  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existingProfile) {
    const { error: membershipError } = await supabase
      .from("memberships")
      .upsert(
        {
          user_id: existingProfile.id,
          organization_id: organizationId,
        },
        { onConflict: "user_id,organization_id", ignoreDuplicates: true },
      );

    if (membershipError) return { error: membershipError.message };

    await supabase
      .from("invites")
      .update({ status: "accepted", accepted_at: new Date().toISOString() })
      .eq("id", invite.id);
  }

  if (sendLink) {
    const headerStore = await headers();
    const siteUrl = siteUrlFromHeaders(headerStore);
    const redirectTo = `${siteUrl}/auth/callback?next=${encodeURIComponent("/portal")}`;

    const { error: otpError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectTo,
        shouldCreateUser: true,
      },
    });

    if (otpError) {
      revalidateAdmin(projectId || undefined);
      return {
        error: `Invite guardado, pero el email falló: ${otpError.message}`,
      };
    }
  }

  revalidateAdmin(projectId || undefined);
  if (existingProfile) {
    return {
      success: sendLink
        ? "Cliente agregado a la org. Magic link enviado."
        : "Cliente agregado a la org.",
    };
  }
  return {
    success: sendLink
      ? "Invite creado. Magic link enviado."
      : "Invite creado.",
  };
}

export async function revokeInvite(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("project_id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("invites")
    .update({ status: "revoked" })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidateAdmin(projectId || undefined);
}
