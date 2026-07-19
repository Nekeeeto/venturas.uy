import type { ReactNode } from "react";

import { requireClientOrAdmin } from "@/lib/auth";

export default async function PortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireClientOrAdmin();
  return children;
}
