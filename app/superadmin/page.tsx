"use client";

import Link from "next/link";
import { Building2, TrendingUp, Users, AlertCircle, CheckCircle, IndianRupee, ShoppingBag } from "lucide-react";
import { MOCK_COMPANIES, PLATFORM_STATS, PLANS } from "@/lib/auth-data";
import { StatCard } from "@/components/dashboard/StatCard";
import { formatCurrency, formatDate, getAvatarColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

const STATUS_COLORS = {
  ACTIVE: "bg-green-50 text-green-700 border-green-200",
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  SUSPENDED: "bg-red-50 text-red-700 border-red-200",
  TRIAL: "bg-blue-50 text-blue-700 border-blue-200",
};

export default function SuperAdminDashboard() {
  const pending = MOCK_COMPANIES.filter((c) => c.status === "PENDING");

  return (
    <div className="space-y-6 max-w-[1300px]">
      {/* Pending alert */}
      {pending.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div>
              <p className="font-bold text-amber-800 text-sm">
                {pending.length} company registration{pending.length !== 1 ? "s" : ""} waiting for approval
              </p>
              <p className="text-xs text-amber-600 mt-0.5">
                {pending.map(c => c.name).join(", ")}
              </p>
            </div>
          </div>
          <Link href="/superadmin/companies" className="flex-shrink-0 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Review Now
          </Link>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Companies" value={String(PLATFORM_STATS.totalCompanies)} icon={Building2} iconBg="bg-teal-100" iconColor="text-teal-600" />
        <StatCard label="Active Companies" value={String(PLATFORM_STATS.activeCompanies)} icon={CheckCircle} iconBg="bg-green-100" iconColor="text-green-600" trend={{ value: "+2 this month", positive: true }} />
        <StatCard label="Monthly Revenue" value={formatCurrency(PLATFORM_STATS.mrr)} icon={IndianRupee} iconBg="bg-indigo-100" iconColor="text-indigo-600" trend={{ value: "+18% vs last month", positive: true }} />
        <StatCard label="Total Orders" value={PLATFORM_STATS.totalOrders.toLocaleString()} icon={ShoppingBag} iconBg="bg-purple-100" iconColor="text-purple-600" />
      </div>

      {/* MRR breakdown by plan */}
      <div className="grid grid-cols-3 gap-4">
        {PLANS.map((plan) => {
          const count = MOCK_COMPANIES.filter((c) => c.plan === plan.id && c.status === "ACTIVE").length;
          const planMrr = count * plan.priceMonthly;
          return (
            <div key={plan.id} className="bg-white rounded-xl border border-slate-200 p-5">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">{plan.name} Plan</p>
              <p className="text-2xl font-extrabold text-slate-900">{count}</p>
              <p className="text-sm text-slate-500 mt-0.5">companies</p>
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-400">MRR</p>
                <p className="font-bold text-indigo-600">{formatCurrency(planMrr)}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent companies */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Recent Companies</h3>
          <Link href="/superadmin/companies" className="text-sm text-teal-600 font-semibold hover:text-teal-700">
            View all →
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["Company", "Plan", "Status", "Orders", "Revenue", "Joined"].map(h => (
                <th key={h} className="px-5 py-3 text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide bg-slate-50 border-b border-slate-100">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_COMPANIES.slice(0, 5).map((company) => (
              <tr key={company.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                      style={{ background: getAvatarColor(company.name) }}
                    >
                      {company.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{company.name}</p>
                      <p className="text-xs text-slate-400">{company.city}, {company.state}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className={cn(
                    "text-xs font-bold",
                    company.plan === "ENTERPRISE" ? "text-indigo-600" : company.plan === "PROFESSIONAL" ? "text-teal-600" : "text-slate-500"
                  )}>
                    {company.plan}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className={cn("text-[11px] font-bold px-2.5 py-1 rounded-full border", STATUS_COLORS[company.status])}>
                    {company.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm text-slate-600">{company.totalOrders.toLocaleString()}</td>
                <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                  {company.totalRevenue > 0 ? formatCurrency(company.totalRevenue) : "—"}
                </td>
                <td className="px-5 py-4 text-xs text-slate-400">{formatDate(company.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
