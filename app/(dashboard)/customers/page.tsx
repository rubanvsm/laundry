"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, MessageCircle, Star } from "lucide-react";
import { useCustomerStore } from "@/lib/store";
import { formatCurrency, formatDate, getInitials, getAvatarColor } from "@/lib/utils";

export default function CustomersPage() {
  const router = useRouter();
  const { customers } = useCustomerStore();
  const [search, setSearch] = useState("");

  const filtered = customers.filter((c) =>
    !search ||
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Customers</h1>
          <p className="text-slate-500 text-sm">{customers.length} registered customers</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or phone…"
          className="w-full pl-11 pr-4 py-3 text-sm bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all"
        />
      </div>

      {/* Customer list */}
      <div className="space-y-3">
        {filtered.map((customer) => {
          const avatarColor = getAvatarColor(customer.name);
          return (
            <div
              key={customer.id}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-teal-200 transition-all"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: avatarColor + "22", color: avatarColor }}
                >
                  {getInitials(customer.name)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900">{customer.name}</p>
                    {customer.isVIP && (
                      <span className="flex items-center gap-0.5 bg-amber-50 text-amber-600 border border-amber-200 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        <Star className="w-2.5 h-2.5" /> VIP
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">+91 {customer.phone}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs bg-teal-50 text-teal-700 border border-teal-200 font-semibold px-2 py-0.5 rounded-full">
                      {customer.totalOrders} orders
                    </span>
                    <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 font-semibold px-2 py-0.5 rounded-full">
                      {formatCurrency(customer.totalSpent)} spent
                    </span>
                    <span className="text-xs text-slate-400 hidden sm:block">
                      Last: {formatDate(customer.lastVisit)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button className="p-2.5 rounded-xl bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => router.push(`/new-order?phone=${customer.phone}`)}
                    className="flex items-center gap-1.5 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-xl transition-all active:scale-[0.98]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Order
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
