"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Building2, Users, BarChart3, Settings, LogOut, Bell, Crown } from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { PLATFORM_STATS } from "@/lib/auth-data";
import { cn } from "@/lib/utils";

const SA_NAV = [
  { href: "/superadmin",           label: "Dashboard", icon: LayoutDashboard },
  { href: "/superadmin/companies", label: "Companies", icon: Building2 },
  { href: "/superadmin/users",     label: "Users",     icon: Users },
  { href: "/superadmin/reports",   label: "Analytics", icon: BarChart3 },
  { href: "/superadmin/settings",  label: "Settings",  icon: Settings },
];

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated || !user) { router.replace("/auth/login"); return; }
    if (user.role !== "SUPERADMIN")  { router.replace("/dashboard"); }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user || user.role !== "SUPERADMIN") return null;

  const handleLogout = () => { logout(); router.push("/auth/login"); };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex w-[240px] bg-[#0F172A] text-white flex-col flex-shrink-0 fixed top-0 bottom-0 left-0 z-50">

        {/* Logo */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="bg-white rounded-xl p-2.5 mb-2 flex items-center justify-center">
            <Image src="/salavai-logo.png" alt="The Salavai Laundry" width={160} height={48} className="object-contain h-10 w-auto" priority />
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <Crown className="w-3 h-3 text-amber-400" />
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Super Admin Portal</span>
          </div>
        </div>

        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {SA_NAV.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link key={href} href={href} className={cn(
                "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive ? "bg-[#1A3A8F] text-white" : "text-slate-400 hover:text-white hover:bg-white/10"
              )}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
                {label === "Companies" && PLATFORM_STATS.pendingApprovals > 0 && (
                  <span className="ml-auto bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {PLATFORM_STATS.pendingApprovals}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="px-4 py-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
              <Crown className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name ?? "Super Admin"}</p>
              <p className="text-xs text-slate-400">Platform Owner</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg text-xs font-medium transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 md:ml-[240px] flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 bg-white border-b border-slate-200 z-40">
          <div className="flex items-center justify-between px-6 h-[60px]">
            <h2 className="font-bold text-slate-800 text-base">
              {SA_NAV.find(n => n.href === pathname)?.label ?? "Super Admin"}
            </h2>
            <div className="flex items-center gap-3">
              {PLATFORM_STATS.pendingApprovals > 0 && (
                <Link href="/superadmin/companies" className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-amber-100 transition-colors">
                  ⚠ {PLATFORM_STATS.pendingApprovals} pending
                </Link>
              )}
              <div className="relative">
                <Bell className="w-5 h-5 text-slate-500" />
                {PLATFORM_STATS.pendingApprovals > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] font-bold text-white flex items-center justify-center">
                    {PLATFORM_STATS.pendingApprovals}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full border border-indigo-200">
                👑 Super Admin
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 bg-slate-50 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
