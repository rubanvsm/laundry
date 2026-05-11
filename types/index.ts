// ─── Order ────────────────────────────────────────────────────────────────────

export type OrderStatus =
  | "RECEIVED"
  | "SORTING"
  | "PROCESSING"
  | "DRYING"
  | "FINISHING"
  | "QUALITY_CHECK"
  | "READY"
  | "COMPLETED";

export type PaymentStatus = "PAID" | "UNPAID" | "PARTIAL";

export type ServiceType =
  | "WASH_FOLD"
  | "DRY_CLEAN"
  | "IRONING"
  | "PREMIUM_CLEAN"
  | "WASH_IRON"
  | "SHOE_CLEAN"
  | "BLANKET"
  | "CURTAIN";

export interface OrderItem {
  serviceId: ServiceType;
  serviceName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: string;
  tokenNumber: string;
  customer: Customer;
  items: OrderItem[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  isExpress: boolean;
  subtotal: number;
  expressSurcharge: number;
  total: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  estimatedReady?: string;
  timeline: TimelineEvent[];
  reworkCount: number;
  assignedTo?: string;
}

export interface TimelineEvent {
  id: string;
  stage: OrderStatus;
  timestamp: string;
  note?: string;
  doneBy?: string;
}

// ─── Customer ─────────────────────────────────────────────────────────────────

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalOrders: number;
  totalSpent: number;
  lastVisit: string;
  createdAt: string;
  avatar?: string;
  isVIP?: boolean;
}

// ─── Service ──────────────────────────────────────────────────────────────────

export interface Service {
  id: ServiceType;
  name: string;
  description: string;
  pricePerUnit: number;
  unit: string;
  icon: string;
  category: "WASH" | "DRY" | "IRON" | "SPECIALTY";
  turnaroundHours: number;
  expressAvailable: boolean;
}

// ─── Staff ────────────────────────────────────────────────────────────────────

export type StaffRole = "OWNER" | "SUPERVISOR" | "RECEPTIONIST" | "WORKER";

export interface Staff {
  id: string;
  name: string;
  phone: string;
  role: StaffRole;
  avatar?: string;
  joinedAt: string;
  ordersCompleted: number;
  rating: number;
  isActive: boolean;
  shift?: string;
}

// ─── Reports ──────────────────────────────────────────────────────────────────

export interface DailyRevenue {
  date: string;
  day: string;
  revenue: number;
  orders: number;
  expressOrders: number;
}

export interface ServiceStats {
  serviceId: ServiceType;
  serviceName: string;
  count: number;
  revenue: number;
  percentage: number;
}

export interface DashboardStats {
  todayRevenue: number;
  todayOrders: number;
  pendingPayments: number;
  pendingPaymentsAmount: number;
  readyForPickup: number;
  activeOrders: number;
  revenueChangePercent: number;
  ordersChangePercent: number;
}

// ─── New Order Form ───────────────────────────────────────────────────────────

export interface NewOrderFormValues {
  phone: string;
  customerName?: string;
  items: { serviceId: ServiceType; quantity: number }[];
  isExpress: boolean;
  notes?: string;
  paymentMode?: "CASH" | "UPI" | "CARD" | "CREDIT";
}

// ─── Notification ─────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  type: "ORDER_READY" | "PAYMENT_DUE" | "NEW_ORDER" | "REWORK";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  orderId?: string;
}

// ─── Shop Settings ────────────────────────────────────────────────────────────

export interface ShopSettings {
  shopName: string;
  ownerName: string;
  phone: string;
  address: string;
  whatsappNumber: string;
  openTime: string;
  closeTime: string;
  currency: string;
  expressMultiplier: number;
  logoUrl?: string;
  gstNumber?: string;
  enableWhatsappInvoice: boolean;
  enableSMSReminder: boolean;
}
