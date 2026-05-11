"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Filter, Search } from "lucide-react";
import { OrderCard } from "@/components/orders/OrderCard";
import { StageBadge } from "@/components/orders/StageBadge";
import { useOrderStore } from "@/lib/store";
import { ORDER_STATUS_LABELS } from "@/lib/utils";
import type { OrderStatus } from "@/types";

const FILTER_OPTIONS: (OrderStatus | "ALL")[] = [
  "ALL", "RECEIVED", "SORTING", "PROCESSING", "DRYING", "FINISHING", "READY", "COMPLETED",
];

export default function OrdersPage() {
  const router = useRouter();
  const { orders } = useOrderStore();
  const [filter, setFilter] = useState<OrderStatus | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    const matchStatus = filter === "ALL" || o.status === filter;
    const matchSearch = !search || (
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search) ||
      o.tokenNumber.toLowerCase().includes(search.toLowerCase())
    );
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-5 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Active Orders</h1>
          <p className="text-slate-500 text-sm">{orders.length} total orders</p>
        </div>
      </div>

      {/* Search + filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, or token…"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {FILTER_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={
                filter === status
                  ? "px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-600 text-white"
                  : "px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200"
              }
            >
              {status === "ALL" ? "All Orders" : ORDER_STATUS_LABELS[status]}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-slate-500 mb-3">{filtered.length} orders</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 text-slate-400">
              <p className="text-4xl mb-3">📦</p>
              <p className="font-semibold">No orders found</p>
              <p className="text-sm mt-1">Try adjusting your filter or search</p>
            </div>
          ) : (
            filtered.map((order) => (
              <div key={order.id} className="space-y-2">
                <OrderCard
                  order={order}
                  onClick={() => router.push(`/orders/${order.id}`)}
                />
                {order.status !== "COMPLETED" && order.status !== "READY" && (
                  <button className="w-full py-2.5 text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 rounded-xl hover:bg-teal-100 transition-colors">
                    Move to Next Stage →
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
