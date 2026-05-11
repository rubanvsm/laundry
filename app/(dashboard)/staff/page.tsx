"use client";

import { UserPlus } from "lucide-react";
import { MOCK_STAFF } from "@/lib/mock-data";
import { STAFF_ROLE_COLORS, getInitials, getAvatarColor, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function StaffPage() {
  const active = MOCK_STAFF.filter((s) => s.isActive);
  const inactive = MOCK_STAFF.filter((s) => !s.isActive);

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Staff</h1>
          <p className="text-slate-500 text-sm">{active.length} active · {inactive.length} inactive</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-all text-sm">
          <UserPlus className="w-4 h-4" />
          Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_STAFF.map((member) => {
          const avatarColor = getAvatarColor(member.name);
          return (
            <div
              key={member.id}
              className={cn(
                "bg-white rounded-xl border p-5 space-y-4 transition-all hover:shadow-sm",
                member.isActive ? "border-slate-200" : "border-slate-100 opacity-60"
              )}
            >
              {/* Header */}
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: avatarColor + "22", color: avatarColor }}
                >
                  {getInitials(member.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900 truncate">{member.name}</p>
                    {!member.isActive && (
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                        Off
                      </span>
                    )}
                  </div>
                  <span className={cn(
                    "text-[11px] font-bold px-2 py-0.5 rounded-full border",
                    STAFF_ROLE_COLORS[member.role]
                  )}>
                    {member.role}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-extrabold text-teal-700">{member.ordersCompleted.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Orders Done</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-extrabold text-amber-600">★ {member.rating}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Rating</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-[11px] font-bold text-slate-700">{member.shift ?? "—"}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Shift</p>
                </div>
              </div>

              {/* Joined */}
              <p className="text-xs text-slate-400">Joined {formatDate(member.joinedAt)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
