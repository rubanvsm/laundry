"use client";

import { useOrderStore } from "@/lib/store";
import { formatCurrency, formatDateTime, PAYMENT_STATUS_COLORS, getInitials, getAvatarColor } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { CreditCard } from "lucide-react";

export default function PaymentsPage() {
  const { orders, markOrderPaid } = useOrderStore();
  const unpaid = orders.filter(o => o.paymentStatus === "UNPAID" && o.status !== "RECEIVED");
  const paid = orders.filter(o => o.paymentStatus === "PAID").slice(0, 10);
  const totalDue = unpaid.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6 max-w-[1000px]">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Payments</h1>
        <p className="text-slate-500 text-sm">Track collections and pending dues</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-xs font-bold text-red-500 uppercase">Pending Amount</p>
          <p className="text-2xl font-extrabold text-red-700 mt-1">{formatCurrency(totalDue)}</p>
          <p className="text-xs text-red-400 mt-1">{unpaid.length} orders</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <p className="text-xs font-bold text-green-600 uppercase">Collected Today</p>
          <p className="text-2xl font-extrabold text-green-700 mt-1">{formatCurrency(32860)}</p>
          <p className="text-xs text-green-400 mt-1">12 payments</p>
        </div>
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 col-span-2 md:col-span-1">
          <p className="text-xs font-bold text-teal-600 uppercase">Cash vs UPI</p>
          <p className="text-2xl font-extrabold text-teal-700 mt-1">60% UPI</p>
          <p className="text-xs text-teal-400 mt-1">40% cash</p>
        </div>
      </div>

      {/* Pending */}
      {unpaid.length > 0 && (
        <div>
          <h2 className="font-bold text-slate-800 mb-3">Pending Collections</h2>
          <div className="space-y-2.5">
            {unpaid.map((order) => {
              const avatarColor = getAvatarColor(order.customer.name);
              return (
                <div key={order.id} className="bg-white border border-red-100 rounded-xl p-4 flex items-center gap-4 hover:border-red-200 transition-all">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: avatarColor + "22", color: avatarColor }}
                  >
                    {getInitials(order.customer.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900">{order.customer.name}</p>
                    <p className="text-xs text-slate-400">{order.tokenNumber} · {formatDateTime(order.createdAt)}</p>
                  </div>
                  <p className="font-extrabold text-red-600 text-lg">{formatCurrency(order.total)}</p>
                  <button
                    onClick={() => markOrderPaid(order.id)}
                    className="flex items-center gap-1.5 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-xl transition-all active:scale-[0.98]"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    Collect
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent paid */}
      <div>
        <h2 className="font-bold text-slate-800 mb-3">Recent Payments</h2>
        <div className="space-y-2">
          {paid.map((order) => {
            const avatarColor = getAvatarColor(order.customer.name);
            return (
              <div key={order.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: avatarColor + "22", color: avatarColor }}
                >
                  {getInitials(order.customer.name)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800">{order.customer.name}</p>
                  <p className="text-xs text-slate-400">{order.tokenNumber}</p>
                </div>
                <p className="font-bold text-green-600">{formatCurrency(order.total)}</p>
                <span className="text-xs text-green-600 bg-green-50 border border-green-200 font-bold px-2.5 py-1 rounded-full">
                  ✓ Paid
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
