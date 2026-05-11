"use client";

import { Clock, Zap } from "lucide-react";
import { cn, formatCurrency, timeAgo, getInitials, getAvatarColor,
  ORDER_STATUS_COLORS, PAYMENT_STATUS_COLORS } from "@/lib/utils";
import type { Order } from "@/types";

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
  compact?: boolean;
}

export function OrderCard({ order, onClick, compact = false }: OrderCardProps) {
  const initials = getInitials(order.customer.name);
  const avatarColor = getAvatarColor(order.customer.name);

  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-xl border border-slate-200 p-3.5 cursor-pointer",
        "hover:shadow-md hover:border-teal-200 hover:-translate-y-0.5",
        "transition-all duration-150 active:scale-[0.98]",
        compact ? "mb-2.5" : "mb-0"
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: avatarColor + "22", color: avatarColor }}
          >
            {initials}
          </div>
          <div>
            <p className="font-semibold text-sm text-slate-900 leading-tight">
              {order.customer.name}
            </p>
            <p className="text-[11px] text-slate-400 font-mono">{order.tokenNumber}</p>
          </div>
        </div>

        {order.isExpress && (
          <span className="flex items-center gap-0.5 bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            <Zap className="w-2.5 h-2.5" />
            Express
          </span>
        )}
      </div>

      {/* Service + amount */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500">
          {order.items.map(i => i.serviceName).join(", ")}
        </span>
        <span className="font-bold text-sm text-teal-700">
          {formatCurrency(order.total)}
        </span>
      </div>

      {/* Status row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
          <Clock className="w-3 h-3" />
          {timeAgo(order.createdAt)}
        </div>
        <div className="flex items-center gap-1.5">
          <span className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
            PAYMENT_STATUS_COLORS[order.paymentStatus]
          )}>
            {order.paymentStatus === "PAID" ? "✓ Paid" : `₹ Unpaid`}
          </span>
        </div>
      </div>

      {/* Rework badge */}
      {order.reworkCount > 0 && (
        <div className="mt-2 text-[10px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-2 py-1">
          ⚠ Rework #{order.reworkCount}
        </div>
      )}
    </div>
  );
}
