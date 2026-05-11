import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  subtext?: string;
  icon: LucideIcon;
  iconBg?: string;
  iconColor?: string;
  trend?: { value: string; positive: boolean };
  onClick?: () => void;
  highlight?: boolean;
}

export function StatCard({
  label, value, subtext, icon: Icon,
  iconBg = "bg-slate-100", iconColor = "text-slate-600",
  trend, onClick, highlight,
}: StatCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 transition-all duration-150",
        onClick && "cursor-pointer hover:shadow-md hover:border-teal-200 hover:-translate-y-0.5",
        highlight && "border-teal-200 bg-teal-50/30"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
          <p className={cn(
            "text-2xl font-extrabold mt-1 tracking-tight",
            highlight ? "text-teal-700" : "text-slate-900"
          )}>
            {value}
          </p>
        </div>
        <div className={cn("p-2.5 rounded-xl", iconBg)}>
          <Icon className={cn("w-5 h-5", iconColor)} />
        </div>
      </div>

      {(trend || subtext) && (
        <div className="flex items-center gap-1">
          {trend && (
            <span className={cn(
              "text-xs font-semibold",
              trend.positive ? "text-green-600" : "text-red-500"
            )}>
              {trend.positive ? "↑" : "↓"} {trend.value}
            </span>
          )}
          {subtext && (
            <span className="text-xs text-slate-500">{subtext}</span>
          )}
        </div>
      )}
    </div>
  );
}
