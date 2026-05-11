"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  IndianRupee, ShoppingBag, AlertCircle, PackageCheck,
  Plus, ScanLine, MessageCircle, CreditCard,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { OrderCard } from "@/components/orders/OrderCard";
import { StageBadge } from "@/components/orders/StageBadge";
import { useOrderStore, useAuthStore } from "@/lib/store";
import { DASHBOARD_STATS } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import type { OrderStatus } from "@/types";

const KANBAN_COLUMNS: { status: OrderStatus; label: string }[] = [
  { status: "RECEIVED", label: "Received" },
  { status: "PROCESSING", label: "In Process" },
  { status: "READY", label: "Ready for Pickup" },
];

const QUICK_ACTIONS = [
  { label: "New Order", icon: Plus, href: "/new-order", bg: "bg-teal-50", color: "text-teal-700", border: "border-teal-200" },
  { label: "Scan Token", icon: ScanLine, href: "/orders", bg: "bg-blue-50", color: "text-blue-700", border: "border-blue-200" },
  { label: "Send Reminder", icon: MessageCircle, href: "#", bg: "bg-green-50", color: "text-green-700", border: "border-green-200" },
  { label: "Mark Paid", icon: CreditCard, href: "/pickup", bg: "bg-orange-50", color: "text-orange-700", border: "border-orange-200" },
];

export default function DashboardPage() {
  const router = useRouter();
  const { orders, getOrdersByStatus } = useOrderStore();

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Good morning, Rajan 👋
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long", day: "numeric", month: "long", year: "numeric",
            })} · Counter 1
          </p>
        </div>
        <Link
          href="/new-order"
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-3 rounded-xl transition-all active:scale-95 shadow-sm shadow-teal-600/30 text-sm"
        >
          <Plus className="w-4 h-4" />
          New Order
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Today's Revenue"
          value={formatCurrency(DASHBOARD_STATS.todayRevenue)}
          icon={IndianRupee}
          iconBg="bg-green-100"
          iconColor="text-green-600"
          trend={{ value: `+${DASHBOARD_STATS.revenueChangePercent}% vs yesterday`, positive: true }}
        />
        <StatCard
          label="Today's Orders"
          value={String(DASHBOARD_STATS.todayOrders)}
          icon={ShoppingBag}
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
          trend={{ value: "+8 vs yesterday", positive: true }}
        />
        <StatCard
          label="Pending Payments"
          value={formatCurrency(DASHBOARD_STATS.pendingPaymentsAmount)}
          subtext={`· ${DASHBOARD_STATS.pendingPayments} orders`}
          icon={AlertCircle}
          iconBg="bg-red-100"
          iconColor="text-red-500"
        />
        <StatCard
          label="Ready for Pickup"
          value={String(DASHBOARD_STATS.readyForPickup)}
          subtext="· Tap to view"
          icon={PackageCheck}
          iconBg="bg-teal-100"
          iconColor="text-teal-600"
          onClick={() => router.push("/pickup")}
          highlight
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Live Order Tracker</h2>
          <Link href="/orders" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {KANBAN_COLUMNS.map(({ status }) => {
            const columnOrders = getOrdersByStatus(status);
            return (
              <div key={status} className="kanban-column">
                <div className="flex items-center justify-between mb-3">
                  <StageBadge status={status} />
                  <span className="bg-white border border-slate-200 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full">
                    {columnOrders.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {columnOrders.length === 0 ? (
                    <div className="text-center py-8 text-slate-300 text-sm">No orders here</div>
                  ) : (
                    columnOrders.map((order) => (
                      <OrderCard
                        key={order.id}
                        order={order}
                        compact
                        onClick={() => router.push(`/orders/${order.id}`)}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className={`action-card border ${action.bg} ${action.border} ${action.color} hover:shadow-sm`}
              >
                <div className={`p-3 rounded-xl ${action.bg} border ${action.border}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-semibold">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
