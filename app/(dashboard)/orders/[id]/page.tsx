"use client";

import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, MessageCircle, CreditCard, ArrowRight } from "lucide-react";
import { StageBadge } from "@/components/orders/StageBadge";
import { StatusTracker } from "@/components/orders/StatusTracker";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { InvoicePreview } from "@/components/orders/InvoicePreview";
import { useOrderStore } from "@/lib/store";
import {
  formatCurrency, formatDateTime, getInitials, getAvatarColor,
  getNextStatus, buildWhatsAppInvoiceUrl, ORDER_STATUS_LABELS, PAYMENT_STATUS_COLORS,
} from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { getOrderById, updateOrderStatus, markOrderPaid } = useOrderStore();

  const order = getOrderById(params.id as string);

  if (!order) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">🔍</p>
        <p className="font-bold text-slate-700">Order not found</p>
        <button onClick={() => router.back()} className="mt-4 text-teal-600 text-sm font-medium">
          ← Go back
        </button>
      </div>
    );
  }

  const nextStatus = getNextStatus(order.status);
  const avatarColor = getAvatarColor(order.customer.name);
  const whatsappUrl = buildWhatsAppInvoiceUrl(
    order.customer.phone, order.tokenNumber, order.customer.name, order.total
  );

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-extrabold text-slate-900">Order {order.tokenNumber}</h1>
          <p className="text-xs text-slate-400">{formatDateTime(order.createdAt)}</p>
        </div>
        <StageBadge status={order.status} />
      </div>

      {/* Status tracker */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <p className="text-sm font-semibold text-slate-700 mb-5">Order Progress</p>
        <StatusTracker currentStatus={order.status} />
      </div>

      {/* Customer info */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">Customer</p>
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: avatarColor + "22", color: avatarColor }}
          >
            {getInitials(order.customer.name)}
          </div>
          <div className="flex-1">
            <p className="font-bold text-slate-900">{order.customer.name}</p>
            <p className="text-sm text-slate-500">+91 {order.customer.phone}</p>
            <p className="text-xs text-teal-600 mt-0.5">
              {order.customer.totalOrders} previous orders
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs font-semibold hover:bg-green-100 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Invoice preview */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Invoice</p>
          <span className={cn(
            "text-xs font-bold px-2.5 py-1 rounded-full border",
            PAYMENT_STATUS_COLORS[order.paymentStatus]
          )}>
            {order.paymentStatus}
          </span>
        </div>
        <InvoicePreview order={order} />
        {order.paymentStatus === "UNPAID" && (
          <button
            onClick={() => markOrderPaid(order.id)}
            className="mt-4 w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
          >
            <CreditCard className="w-4 h-4" />
            Collect Payment — {formatCurrency(order.total)}
          </button>
        )}
      </div>

      {/* Move to next stage */}
      {nextStatus && order.status !== "COMPLETED" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">Next Action</p>
          <button
            onClick={() => updateOrderStatus(order.id, nextStatus)}
            className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Move to {ORDER_STATUS_LABELS[nextStatus]}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-4">Order Timeline</p>
        <OrderTimeline events={order.timeline} />
      </div>

      {/* Notes */}
      {order.notes && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-1">Special Instructions</p>
          <p className="text-sm text-amber-800">{order.notes}</p>
        </div>
      )}
    </div>
  );
}
