"use client";

import { useState } from "react";
import Image from "next/image";
import { Bell, Search, ChevronDown } from "lucide-react";
import { useNotificationStore, useAuthStore } from "@/lib/store";
import { DASHBOARD_STATS } from "@/lib/mock-data";
import { formatCurrency, cn } from "@/lib/utils";

export function TopBar() {
  const { unreadCount, notifications, markRead, markAllRead } = useNotificationStore();
  const { user } = useAuthStore();
  const [notifOpen, setNotifOpen] = useState(false);

  const displayName  = user?.name ?? "Admin";
  const initials     = displayName.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 z-40">
      <div className="flex items-center gap-3 px-4 md:px-6 h-[60px]">

        {/* Mobile logo */}
        <div className="md:hidden flex-shrink-0">
          <Image src="/salavai-logo.png" alt="The Salavai Laundry" width={110} height={32} className="h-8 w-auto object-contain" />
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search orders, customers…"
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>

        <div className="flex-1 md:flex-none" />

        {/* Revenue pill */}
        <div className="hidden sm:flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
          <span className="text-xs text-green-600 font-medium">Today</span>
          <span className="text-sm font-bold text-green-700">{formatCurrency(DASHBOARD_STATS.todayRevenue)}</span>
        </div>

        {/* Notification bell */}
        <div className="relative">
          <button onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors">
            <Bell className="w-4.5 h-4.5 text-slate-600" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden animate-scale-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <p className="font-semibold text-sm">Notifications</p>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-blue-600 font-medium hover:text-blue-700">Mark all read</button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} onClick={() => markRead(n.id)}
                    className={cn("px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0", !n.read && "bg-blue-50/50")}>
                    <div className="flex items-start gap-2">
                      {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />}
                      <div className={cn(!n.read ? "" : "ml-4")}>
                        <p className="text-sm font-medium text-slate-800">{n.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{n.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 rounded-lg px-2 py-1 transition-colors">
          <div className="w-8 h-8 rounded-full bg-[#1A3A8F] flex items-center justify-center text-xs font-bold text-white">
            {initials}
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-slate-800 leading-tight">{displayName.split(" ")[0]}</p>
            <p className="text-[10px] text-slate-400">Admin</p>
          </div>
          <ChevronDown className="w-3 h-3 text-slate-400 hidden md:block" />
        </div>
      </div>
    </header>
  );
}
