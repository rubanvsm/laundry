"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, PlusCircle, Package, CheckSquare,
  Users, CreditCard, BarChart3, UserCog, Settings, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/auth-store";

const NAV_ITEMS = [
  { href: "/dashboard",  label: "Dashboard",        icon: LayoutDashboard },
  { href: "/new-order",  label: "New Order",         icon: PlusCircle, highlight: true },
  { href: "/orders",     label: "Active Orders",     icon: Package },
  { href: "/pickup",     label: "Ready for Pickup",  icon: CheckSquare },
  { href: "/customers",  label: "Customers",         icon: Users },
  { href: "/payments",   label: "Payments",          icon: CreditCard },
  { href: "/reports",    label: "Reports",           icon: BarChart3 },
  { href: "/staff",      label: "Staff",             icon: UserCog },
  { href: "/settings",   label: "Settings",          icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router  = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => { logout(); router.push("/auth/login"); };

  const displayName = user?.name ?? "Shop Admin";
  const initials    = displayName.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-[#0F172A] text-white flex flex-col z-50 hidden md:flex">

      {/* ── Logo ── */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="bg-white rounded-xl p-2.5 flex items-center justify-center">
          <Image
            src="/salavai-logo.png"
            alt="The Salavai Laundry"
            width={160}
            height={48}
            className="object-contain h-10 w-auto"
            priority
          />
        </div>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto custom-scrollbar">
        {NAV_ITEMS.map(({ href, label, icon: Icon, highlight }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-[#1A3A8F] text-white"
                  : "text-slate-400 hover:text-white hover:bg-white/10",
                highlight && !isActive && "text-blue-400"
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{label}</span>
              {highlight && (
                <span className="ml-auto bg-[#C0392B] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  NEW
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── User + logout ── */}
      <div className="px-4 py-4 border-t border-white/10 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#1A3A8F] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{displayName}</p>
            <p className="text-xs text-slate-400">Admin</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg text-xs font-medium transition-all"
        >
          <LogOut className="w-3.5 h-3.5" /> Sign out
        </button>
      </div>
    </aside>
  );
}
