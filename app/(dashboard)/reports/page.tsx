"use client";

import { useState } from "react";
import { TrendingUp, IndianRupee, ShoppingBag, Users, RefreshCw } from "lucide-react";
import { RevenueChart, OrderTrendChart, ServiceBreakdownChart } from "@/components/reports/RevenueChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { REVENUE_DATA, SERVICE_STATS } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const TABS = ["Revenue", "Services", "Orders", "Staff"];

export default function ReportsPage() {
  const [tab, setTab] = useState("Revenue");
  const [range, setRange] = useState("7d");

  const weeklyRevenue = REVENUE_DATA.reduce((s, d) => s + d.revenue, 0);
  const weeklyOrders = REVENUE_DATA.reduce((s, d) => s + d.orders, 0);
  const avgOrderValue = Math.round(weeklyRevenue / weeklyOrders);

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm">Insights for smarter decisions</p>
        </div>
        <div className="flex items-center gap-2">
          {["7d", "30d", "90d"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={
                range === r
                  ? "px-3 py-1.5 text-xs font-bold bg-teal-600 text-white rounded-lg"
                  : "px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50"
              }
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Weekly Revenue"
          value={formatCurrency(weeklyRevenue)}
          icon={IndianRupee}
          iconBg="bg-green-100"
          iconColor="text-green-600"
          trend={{ value: "+18% vs prev week", positive: true }}
        />
        <StatCard
          label="Total Orders"
          value={String(weeklyOrders)}
          icon={ShoppingBag}
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
          trend={{ value: "+12%", positive: true }}
        />
        <StatCard
          label="Avg Order Value"
          value={formatCurrency(avgOrderValue)}
          icon={TrendingUp}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
          trend={{ value: "+5%", positive: true }}
        />
        <StatCard
          label="Repeat Customers"
          value="68%"
          icon={Users}
          iconBg="bg-teal-100"
          iconColor="text-teal-600"
          trend={{ value: "+3%", positive: true }}
        />
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-100 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={
                tab === t
                  ? "px-6 py-4 text-sm font-bold text-teal-600 border-b-2 border-teal-600 flex-shrink-0"
                  : "px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-700 flex-shrink-0"
              }
            >
              {t}
            </button>
          ))}
        </div>

        <div className="p-5">
          {tab === "Revenue" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-slate-900">Daily Revenue</h3>
                  <p className="text-xs text-slate-400 mt-0.5">This week's earnings by day</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-teal-700">{formatCurrency(weeklyRevenue)}</p>
                  <p className="text-xs text-green-600 font-medium">↑ +18% this week</p>
                </div>
              </div>
              <RevenueChart />
            </div>
          )}

          {tab === "Services" && (
            <div>
              <h3 className="font-bold text-slate-900 mb-5">Service Breakdown</h3>
              <ServiceBreakdownChart />
              <div className="mt-6 grid grid-cols-2 gap-3">
                {SERVICE_STATS.map((s, i) => (
                  <div key={s.serviceId} className="bg-slate-50 rounded-xl p-3.5">
                    <p className="text-xs text-slate-500 font-medium">{s.serviceName}</p>
                    <p className="text-lg font-extrabold text-slate-900 mt-0.5">{formatCurrency(s.revenue)}</p>
                    <p className="text-xs text-slate-400">{s.count} orders</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "Orders" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-slate-900">Order Volume</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Total & express orders per day</p>
                </div>
              </div>
              <OrderTrendChart />
              <div className="mt-4 flex gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-blue-500 inline-block rounded" />
                  <span className="text-slate-500">Total Orders</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-orange-500 inline-block rounded border-dashed" />
                  <span className="text-slate-500">Express Orders</span>
                </div>
              </div>
            </div>
          )}

          {tab === "Staff" && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900">Staff Productivity</h3>
              {[
                { name: "Rajan Pillai", role: "Supervisor", orders: 142, revenue: 48000, rating: 4.8 },
                { name: "Kavya Menon", role: "Receptionist", orders: 89, revenue: 0, rating: 4.9 },
                { name: "Babu Kumar", role: "Worker", orders: 203, revenue: 0, rating: 4.6 },
                { name: "Leela Devi", role: "Worker", orders: 178, revenue: 0, rating: 4.7 },
              ].map((staff) => (
                <div key={staff.name} className="flex items-center gap-4 bg-slate-50 rounded-xl p-4">
                  <div
                    className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-xs font-bold text-teal-700 flex-shrink-0"
                  >
                    {staff.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 text-sm">{staff.name}</p>
                    <p className="text-xs text-slate-400">{staff.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-700">{staff.orders} orders</p>
                    <p className="text-xs text-amber-600">★ {staff.rating}</p>
                  </div>
                  <div className="w-20">
                    <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-500 rounded-full"
                        style={{ width: `${(staff.orders / 203) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
