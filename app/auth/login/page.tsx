import type { Metadata } from "next";

import { LoginForm } from "@/app/auth/login/login-form";

export const metadata: Metadata = {
  title: "Ingresar · Venturas",
  description: "Accedé al portal de clientes con un link mágico.",
};

type LoginPageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath =
    params.next && params.next.startsWith("/") ? params.next : "/portal";
  const configMissing =
    params.error === "config" ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--background-deep)] px-6 py-16">
      <div className="mb-10 text-center">
        <p className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Venturas
        </p>
        <h1 className="mt-4 text-xl font-semibold text-[var(--on-surface)]">
          Acceso clientes
        </h1>
        <p className="mt-2 max-w-sm text-sm text-[var(--text-muted)]">
          Te enviamos un link por email. Sin contraseña.
        </p>
      </div>
      {configMissing ? (
        <p className="max-w-sm text-center text-sm text-[var(--error)]" role="alert">
          Falta configurar Supabase. Copiá{" "}
          <code className="text-[var(--on-surface)]">.env.local.example</code> a{" "}
          <code className="text-[var(--on-surface)]">.env.local</code> y completá
          las keys.
        </p>
      ) : (
        <LoginForm nextPath={nextPath} />
      )}
    </main>
  );
}
