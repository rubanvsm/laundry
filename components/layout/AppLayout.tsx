"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { TopBar } from "./TopBar";
import { cn } from "@/lib/utils";

interface AppLayoutProps {
  children: React.ReactNode;
}

// AppLayout is ONLY used inside (dashboard) group — never on auth or landing pages
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main content area — offset by sidebar width on md+ */}
      <div className="flex flex-col flex-1 min-h-screen md:ml-[220px]">
        {/* Sticky top bar */}
        <TopBar />

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6 animate-fade-in">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  );
}
