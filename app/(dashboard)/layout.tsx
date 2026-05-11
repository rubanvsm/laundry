"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuthStore } from "@/lib/auth-store";

// Only authenticated, non-superadmin users reach these routes.
// Unauthenticated users are redirected to /auth/login.
// Superadmin users are redirected to /superadmin.
export default function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated || !user) {
      router.replace("/auth/login");
      return;
    }
    if (user.role === "SUPERADMIN") {
      router.replace("/superadmin");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user || user.role === "SUPERADMIN") {
    return null; // Will redirect
  }

  return <AppLayout>{children}</AppLayout>;
}
