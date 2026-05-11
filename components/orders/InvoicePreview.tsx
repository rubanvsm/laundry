import { formatCurrency, formatDateTime } from "@/lib/utils";
import { SHOP_SETTINGS } from "@/lib/mock-data";
import type { Order } from "@/types";

interface InvoicePreviewProps {
  order: Order;
}

export function InvoicePreview({ order }: InvoicePreviewProps) {
  return (
    <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-5 font-mono text-sm">
      {/* Header */}
      <div className="text-center border-b border-dashed border-slate-300 pb-3 mb-3">
        <p className="font-bold text-base">{SHOP_SETTINGS.shopName.toUpperCase()}</p>
        <p className="text-xs text-slate-500">{SHOP_SETTINGS.address}</p>
        <p className="text-xs text-slate-500">📞 {SHOP_SETTINGS.phone}</p>
      </div>

      {/* Token */}
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-500">Token No.</span>
        <span className="font-bold">{order.tokenNumber}</span>
      </div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-500">Date</span>
        <span>{formatDateTime(order.createdAt)}</span>
      </div>
      <div className="flex justify-between text-xs mb-3">
        <span className="text-slate-500">Customer</span>
        <span className="font-medium">{order.customer.name}</span>
      </div>

      {/* Items */}
      <div className="border-t border-dashed border-slate-300 pt-3 mb-3">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-xs mb-1">
            <span>
              {item.serviceName} × {item.quantity}
            </span>
            <span>{formatCurrency(item.total)}</span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-dashed border-slate-300 pt-2 space-y-1">
        <div className="flex justify-between text-xs text-slate-500">
          <span>Subtotal</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        {order.isExpress && (
          <div className="flex justify-between text-xs text-orange-600">
            <span>⚡ Express (50%)</span>
            <span>+{formatCurrency(order.expressSurcharge)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold border-t border-slate-300 pt-1 mt-1">
          <span>TOTAL</span>
          <span>{formatCurrency(order.total)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-3 text-[11px] text-slate-400 border-t border-dashed border-slate-300 pt-3">
        {order.isExpress
          ? "⚡ Express order — Ready within 12 hours"
          : "✨ Standard — Ready within 24–48 hours"}
        <br />
        Thank you for choosing {SHOP_SETTINGS.shopName}! 🙏
      </div>
    </div>
  );
}
