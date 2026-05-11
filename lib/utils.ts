import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { OrderStatus, PaymentStatus, StaffRole } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Currency ─────────────────────────────────────────────────────────────────

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyCompact(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}k`;
  return `₹${amount}`;
}

// ─── Date / Time ──────────────────────────────────────────────────────────────

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

export function formatTime(dateString: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(dateString));
}

export function formatDateTime(dateString: string): string {
  return `${formatDate(dateString)}, ${formatTime(dateString)}`;
}

// ─── Status ───────────────────────────────────────────────────────────────────

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  RECEIVED: "Received",
  SORTING: "Sorting",
  PROCESSING: "Processing",
  DRYING: "Drying",
  FINISHING: "Finishing",
  QUALITY_CHECK: "Quality Check",
  READY: "Ready",
  COMPLETED: "Completed",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  RECEIVED: "bg-blue-50 text-blue-700 border-blue-200",
  SORTING: "bg-purple-50 text-purple-700 border-purple-200",
  PROCESSING: "bg-orange-50 text-orange-700 border-orange-200",
  DRYING: "bg-yellow-50 text-yellow-700 border-yellow-200",
  FINISHING: "bg-pink-50 text-pink-700 border-pink-200",
  QUALITY_CHECK: "bg-indigo-50 text-indigo-700 border-indigo-200",
  READY: "bg-green-50 text-green-700 border-green-200",
  COMPLETED: "bg-gray-100 text-gray-600 border-gray-200",
};

export const ORDER_STATUS_DOT: Record<OrderStatus, string> = {
  RECEIVED: "bg-blue-500",
  SORTING: "bg-purple-500",
  PROCESSING: "bg-orange-500",
  DRYING: "bg-yellow-500",
  FINISHING: "bg-pink-500",
  QUALITY_CHECK: "bg-indigo-500",
  READY: "bg-green-500",
  COMPLETED: "bg-gray-400",
};

export const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  PAID: "bg-green-50 text-green-700 border-green-200",
  UNPAID: "bg-red-50 text-red-700 border-red-200",
  PARTIAL: "bg-yellow-50 text-yellow-700 border-yellow-200",
};

export const STAFF_ROLE_COLORS: Record<StaffRole, string> = {
  OWNER: "bg-purple-50 text-purple-700 border-purple-200",
  SUPERVISOR: "bg-orange-50 text-orange-700 border-orange-200",
  RECEPTIONIST: "bg-teal-50 text-teal-700 border-teal-200",
  WORKER: "bg-blue-50 text-blue-700 border-blue-200",
};

// ─── Order stages ─────────────────────────────────────────────────────────────

export const ORDER_STAGES: OrderStatus[] = [
  "RECEIVED",
  "SORTING",
  "PROCESSING",
  "DRYING",
  "FINISHING",
  "QUALITY_CHECK",
  "READY",
  "COMPLETED",
];

export function getNextStatus(current: OrderStatus): OrderStatus | null {
  const idx = ORDER_STAGES.indexOf(current);
  return idx < ORDER_STAGES.length - 1 ? ORDER_STAGES[idx + 1] : null;
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

const AVATAR_COLORS = [
  "#0D9488", "#3B82F6", "#8B5CF6", "#F97316",
  "#EF4444", "#EC4899", "#22C55E", "#F59E0B",
];

export function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ─── WhatsApp ─────────────────────────────────────────────────────────────────

export function buildWhatsAppInvoiceUrl(
  phone: string,
  orderId: string,
  customerName: string,
  total: number
): string {
  const msg = encodeURIComponent(
    `Hello ${customerName}! 👋\n\n` +
    `Your laundry order *${orderId}* has been received.\n` +
    `💰 Amount: *${formatCurrency(total)}*\n\n` +
    `We'll notify you when it's ready for pickup. Thank you! 🙏\n` +
    `— The Salavai Laundry`
  );
  return `https://wa.me/91${phone}?text=${msg}`;
}

export function buildWhatsAppReadyUrl(
  phone: string,
  orderId: string,
  customerName: string
): string {
  const msg = encodeURIComponent(
    `Hello ${customerName}! 👋\n\n` +
    `Your laundry order *${orderId}* is ready for pickup! 🎉\n\n` +
    `Please visit us at your convenience.\n` +
    `— The Salavai Laundry`
  );
  return `https://wa.me/91${phone}?text=${msg}`;
}

// ─── Misc ─────────────────────────────────────────────────────────────────────

export function calculateExpressTotal(subtotal: number, multiplier = 1.5) {
  return subtotal * multiplier;
}

export function calculateExpressSurcharge(subtotal: number, multiplier = 1.5) {
  return subtotal * (multiplier - 1);
}
