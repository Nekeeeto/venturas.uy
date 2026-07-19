import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/lib/supabase/database.types";

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
};

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    return null;
  }

  return {
    id: data.claims.sub as string,
    email: (data.claims.email as string | undefined) ?? null,
  };
}

export async function getCurrentProfile(): Promise<Profile | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !data) return null;
  return data;
}

export async function requireUser(nextPath?: string) {
  const user = await getCurrentUser();
  if (!user) {
    const qs = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
    redirect(`/auth/login${qs}`);
  }
  return user;
}

export async function requireProfile(nextPath?: string) {
  const profile = await getCurrentProfile();
  if (!profile) {
    const qs = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
    redirect(`/auth/login${qs}`);
  }
  return profile;
}

export async function requireAdmin() {
  const profile = await requireProfile("/admin");
  if (profile.role !== "admin") {
    redirect("/portal");
  }
  return profile;
}

export async function requireClientOrAdmin() {
  return requireProfile("/portal");
}
