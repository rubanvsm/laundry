"use client";

import { useState } from "react";
import { Search, MessageCircle, CheckCircle2, CreditCard } from "lucide-react";
import { useOrderStore } from "@/lib/store";
import {
  formatCurrency, formatDateTime, getInitials, getAvatarColor,
  buildWhatsAppReadyUrl, PAYMENT_STATUS_COLORS,
} from "@/lib/utils";
import { StageBadge } from "@/components/orders/StageBadge";
import { cn } from "@/lib/utils";

export default function PickupPage() {
  const { orders, markOrderPaid, updateOrderStatus } = useOrderStore();
  const [search, setSearch] = useState("");

  const readyOrders = orders.filter((o) => o.status === "READY");
  const filtered = readyOrders.filter((o) => {
    if (!search) return true;
    return (
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search) ||
      o.tokenNumber.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Ready for Pickup</h1>
        <p className="text-slate-500 text-sm">
          {readyOrders.length} order{readyOrders.length !== 1 ? "s" : ""} waiting for customers
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone, or token…"
          className="w-full pl-11 pr-4 py-3.5 text-sm bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all"
        />
      </div>

      {/* Summary chips */}
      <div className="flex gap-3">
        <div className="flex-1 bg-green-50 border border-green-200 rounded-xl p-3.5 text-center">
          <p className="text-2xl font-extrabold text-green-700">
            {readyOrders.filter((o) => o.paymentStatus === "PAID").length}
          </p>
          <p className="text-xs text-green-600 font-medium mt-0.5">Paid & Ready</p>
        </div>
        <div className="flex-1 bg-red-50 border border-red-200 rounded-xl p-3.5 text-center">
          <p className="text-2xl font-extrabold text-red-700">
            {readyOrders.filter((o) => o.paymentStatus === "UNPAID").length}
          </p>
          <p className="text-xs text-red-600 font-medium mt-0.5">Payment Due</p>
        </div>
        <div className="flex-1 bg-teal-50 border border-teal-200 rounded-xl p-3.5 text-center">
          <p className="text-2xl font-extrabold text-teal-700">
            {formatCurrency(readyOrders.filter(o => o.paymentStatus === "UNPAID").reduce((s, o) => s + o.total, 0))}
          </p>
          <p className="text-xs text-teal-600 font-medium mt-0.5">To Collect</p>
        </div>
      </div>

      {/* Order list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400 bg-white rounded-xl border border-slate-200">
            <p className="text-4xl mb-3">✨</p>
            <p className="font-semibold">
              {search ? "No orders match your search" : "No orders ready for pickup yet"}
            </p>
          </div>
        ) : (
          filtered.map((order) => {
            const avatarColor = getAvatarColor(order.customer.name);
            const whatsappUrl = buildWhatsAppReadyUrl(
              order.customer.phone, order.tokenNumber, order.customer.name
            );

            return (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 hover:border-teal-200 transition-all"
              >
                {/* Customer row */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: avatarColor + "22", color: avatarColor }}
                  >
                    {getInitials(order.customer.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900">{order.customer.name}</p>
                    <p className="text-sm text-slate-500">
                      Token: <span className="font-mono font-bold">{order.tokenNumber}</span>
                      {" · "}
                      {order.items.map(i => i.serviceName).join(", ")}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <StageBadge status={order.status} size="sm" />
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                        PAYMENT_STATUS_COLORS[order.paymentStatus]
                      )}>
                        {order.paymentStatus === "PAID"
                          ? `✓ Paid`
                          : `₹ ${formatCurrency(order.total)} due`}
                      </span>
                      {order.isExpress && (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-orange-50 text-orange-700 border border-orange-200 rounded-full">
                          ⚡ Express
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2.5 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs font-semibold hover:bg-green-100 transition-colors flex-shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Remind
                  </a>

                  {order.paymentStatus === "UNPAID" && (
                    <button
                      onClick={() => markOrderPaid(order.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold transition-all active:scale-[0.98]"
                    >
                      <CreditCard className="w-4 h-4" />
                      Collect {formatCurrency(order.total)}
                    </button>
                  )}

                  <button
                    onClick={() => updateOrderStatus(order.id, "COMPLETED")}
                    className={cn(
                      "flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-bold transition-all active:scale-[0.98] border",
                      order.paymentStatus === "PAID"
                        ? "flex-1 bg-green-600 hover:bg-green-700 text-white border-green-600"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {order.paymentStatus === "PAID" ? "Mark Delivered" : "Delivered"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
