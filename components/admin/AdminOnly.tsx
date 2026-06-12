"use client";

import type { ReactNode } from "react";
import { useAdmin } from "./AdminContext";

export default function AdminOnly({ children }: { children: ReactNode }) {
  const { isAdmin } = useAdmin();
  if (!isAdmin) return null;
  return <>{children}</>;
}
