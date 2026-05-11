"use client";

import { useState } from "react";
import {
  IndianRupee, TrendingUp, ShoppingBag, Users,
  Building2, RefreshCw, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { MOCK_COMPANIES, PLANS, PLATFORM_STATS } from "@/lib/auth-data";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ── Mock revenue data ─────────────────────────────────────────────────────────

const MONTHLY_MRR = [
  { month: "Dec", mrr: 24990, companies: 3 },
  { month: "Jan", mrr: 28489, companies: 4 },
  { month: "Feb", mrr: 30988, companies: 5 },
  { month: "Mar", mrr: 30988, companies: 5 },
  { month: "Apr", mrr: 33487, companies: 6 },
  { month: "May", mrr: PLATFORM_STATS.mrr, companies: MOCK_COMPANIES.length },
];

const ORDER_TREND = [
  { month: "Dec", orders: 2800 }, { month: "Jan", orders: 3200 },
  { month: "Feb", orders: 3600 }, { month: "Mar", orders: 3900 },
  { month: "Apr", orders: 4100 }, { month: "May", orders: PLATFORM_STATS.totalOrders },
];

const PLAN_DIST = PLANS.map((p, i) => ({
  name: p.name,
  value: MOCK_COMPANIES.filter(c => c.plan === p.id && c.status === "ACTIVE").length,
  color: ["#0D9488", "#1A3A8F", "#C0392B"][i],
  mrr: MOCK_COMPANIES.filter(c => c.plan === p.id && c.status === "ACTIVE").length * p.priceMonthly,
}));

const SIGNUP_TREND = [
  { month: "Dec", signups: 1 }, { month: "Jan", signups: 2 },
  { month: "Feb", signups: 1 }, { month: "Mar", signups: 0 },
  { month: "Apr", signups: 1 }, { month: "May", signups: 2 },
];

// ── Custom tooltip ────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="font-bold text-slate-700 mb-1">{label}</p>
      {payload.map((e: any, i: number) => (
        <p key={i} style={{ color: e.color }} className="font-medium">
          {e.name}: {e.name.toLowerCase().includes("mrr") || e.name.toLowerCase().includes("revenue") ? `₹${Number(e.value).toLocaleString("en-IN")}` : e.value}
        </p>
      ))}
    </div>
  );
};

type Range = "6m" | "3m" | "1m";

export default function SuperAdminReportsPage() {
  const [range, setRange] = useState<Range>("6m");
  const totalRevenue = MOCK_COMPANIES.reduce((s, c) => s + c.totalRevenue, 0);

  const STATS = [
    { label: "Monthly Recurring Revenue", val: formatCurrency(PLATFORM_STATS.mrr), change: "+12.4%", up: true, icon: IndianRupee, bg: "bg-green-100", ic: "text-green-600" },
    { label: "Annual Run Rate",            val: formatCurrency(PLATFORM_STATS.arr), change: "+12.4%", up: true, icon: TrendingUp,  bg: "bg-indigo-100",ic: "text-indigo-600" },
    { label: "Total Orders (All Shops)",   val: PLATFORM_STATS.totalOrders.toLocaleString(), change: "+8%", up: true, icon: ShoppingBag, bg: "bg-blue-100", ic: "text-blue-600" },
    { label: "Churn Rate",                 val: PLATFORM_STATS.churnRate + "%",  change: "-0.4%", up: false, icon: RefreshCw,  bg: "bg-red-100",  ic: "text-red-500" },
  ];

  return (
    <div className="space-y-6 max-w-[1300px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Platform Analytics</h1>
          <p className="text-slate-500 text-sm">Revenue, growth and performance across all companies</p>
        </div>
        <div className="flex gap-2">
          {(["1m", "3m", "6m"] as Range[]).map((r) => (
            <button key={r} onClick={() => setRange(r)}
              className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                range === r ? "bg-[#1A3A8F] text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >{r}</button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(({ label, val, change, up, icon: Icon, bg, ic }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={cn("p-2.5 rounded-xl", bg)}>
                <Icon className={cn("w-5 h-5", ic)} />
              </div>
              <span className={cn("flex items-center gap-0.5 text-xs font-bold",
                up ? "text-green-600" : "text-red-500")}>
                {up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{val}</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wide font-medium">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* MRR growth */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-1">MRR Growth</h3>
          <p className="text-xs text-slate-400 mb-4">Monthly recurring revenue trend</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_MRR} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F8FAFC" }} />
              <Bar dataKey="mrr" name="MRR" fill="#1A3A8F" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Order trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-1">Total Orders</h3>
          <p className="text-xs text-slate-400 mb-4">Cumulative orders across all companies</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={ORDER_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="orders" name="Orders" stroke="#0D9488" strokeWidth={2.5}
                dot={{ fill: "#0D9488", r: 4, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Plan distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-4">Plan Distribution</h3>
          <div className="flex justify-center mb-4">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={PLAN_DIST} cx="50%" cy="50%" innerRadius={45} outerRadius={72}
                  dataKey="value" paddingAngle={4}>
                  {PLAN_DIST.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v} companies`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {PLAN_DIST.map((p) => (
            <div key={p.name} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <span className="text-sm text-slate-700 font-medium">{p.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold" style={{ color: p.color }}>{p.value} co.</span>
                <p className="text-[10px] text-slate-400">{formatCurrency(p.mrr)}/mo</p>
              </div>
            </div>
          ))}
        </div>

        {/* New signups */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-1">New Signups</h3>
          <p className="text-xs text-slate-400 mb-4">Companies registered per month</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={SIGNUP_TREND} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F8FAFC" }} />
              <Bar dataKey="signups" name="Signups" fill="#C0392B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top companies */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-4">Top Companies by Revenue</h3>
          <div className="space-y-3">
            {MOCK_COMPANIES.filter(c => c.totalRevenue > 0).sort((a, b) => b.totalRevenue - a.totalRevenue).slice(0, 5).map((c, i) => {
              const max = MOCK_COMPANIES.reduce((s, x) => Math.max(s, x.totalRevenue), 0);
              const pct = Math.round(c.totalRevenue / max * 100);
              return (
                <div key={c.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400 w-4">#{i + 1}</span>
                      <span className="font-medium text-slate-800 truncate max-w-[120px]">{c.name}</span>
                    </div>
                    <span className="font-bold text-slate-700 text-xs">{formatCurrency(c.totalRevenue)}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#1A3A8F] rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Company breakdown table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Company Revenue Breakdown</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["Company", "Plan", "Orders", "Revenue", "MRR", "% Share"].map(h => (
                <th key={h} className="px-5 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-slate-50 border-b border-slate-100">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_COMPANIES.sort((a, b) => b.totalRevenue - a.totalRevenue).map((c) => {
              const plan = PLANS.find(p => p.id === c.plan);
              const pct = totalRevenue > 0 ? Math.round(c.totalRevenue / totalRevenue * 100) : 0;
              return (
                <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                        style={{ background: c.plan === "ENTERPRISE" ? "#1A3A8F" : c.plan === "PROFESSIONAL" ? "#0D9488" : "#64748B" }}>
                        {c.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{c.name}</p>
                        <p className="text-[11px] text-slate-400">{c.city}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={cn("text-xs font-bold",
                      c.plan === "ENTERPRISE" ? "text-[#1A3A8F]" : c.plan === "PROFESSIONAL" ? "text-teal-600" : "text-slate-500"
                    )}>{c.plan}</span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-slate-600">{c.totalOrders.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                    {c.totalRevenue > 0 ? formatCurrency(c.totalRevenue) : "—"}
                  </td>
                  <td className="px-5 py-3.5 text-sm font-semibold text-indigo-600">
                    {plan ? formatCurrency(plan.priceMonthly) : "—"}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#1A3A8F] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
