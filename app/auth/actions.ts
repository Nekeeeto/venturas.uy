"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { createClient } from "@/lib/supabase/server";

export type LoginState = {
  error?: string;
  success?: string;
};

function siteUrlFromHeaders(headerStore: Headers) {
  const origin = headerStore.get("origin");
  if (origin) return origin;

  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const proto = headerStore.get("x-forwarded-proto") ?? "http";
  if (host) return `${proto}://${host}`;

  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export async function sendMagicLink(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const next = String(formData.get("next") ?? "/portal");

  if (!email || !email.includes("@")) {
    return { error: "Ingresá un email válido." };
  }

  const supabase = await createClient();
  const headerStore = await headers();
  const siteUrl = siteUrlFromHeaders(headerStore);
  const redirectTo = `${siteUrl}/auth/callback?next=${encodeURIComponent(next || "/portal")}`;

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
      shouldCreateUser: true,
    },
  });

  if (error) {
    return { error: error.message };
  }

  return {
    success: "Te enviamos un link mágico. Revisá tu bandeja de entrada.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/auth/login");
}
