import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order, Customer, Notification, OrderStatus } from "@/types";

// Re-export auth store so dashboard layout can import from one place
export { useAuthStore } from "@/lib/auth-store";
import {
  MOCK_ORDERS,
  MOCK_CUSTOMERS,
  MOCK_NOTIFICATIONS,
  DASHBOARD_STATS,
  generateTokenNumber,
} from "@/lib/mock-data";

// ─── Order Store ──────────────────────────────────────────────────────────────

interface OrderStore {
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "tokenNumber" | "createdAt" | "updatedAt" | "timeline">) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  markOrderPaid: (orderId: string) => void;
  getOrderById: (id: string) => Order | undefined;
  getOrdersByStatus: (status: OrderStatus) => Order[];
  readyOrders: () => Order[];
}

export const useOrderStore = create<OrderStore>()((set, get) => ({
  orders: MOCK_ORDERS,

  addOrder: (orderData) => {
    const now = new Date().toISOString();
    const token = generateTokenNumber();
    const newOrder: Order = {
      ...orderData,
      id: token,
      tokenNumber: token,
      createdAt: now,
      updatedAt: now,
      timeline: [
        {
          id: `TL_${Date.now()}`,
          stage: "RECEIVED",
          timestamp: now,
          doneBy: "Counter Staff",
        },
      ],
    };
    set((state) => ({ orders: [newOrder, ...state.orders] }));
    return newOrder;
  },

  updateOrderStatus: (orderId, status, note) => {
    const now = new Date().toISOString();
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              updatedAt: now,
              timeline: [
                ...o.timeline,
                { id: `TL_${Date.now()}`, stage: status, timestamp: now, note },
              ],
            }
          : o
      ),
    }));
  },

  markOrderPaid: (orderId) => {
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, paymentStatus: "PAID", updatedAt: new Date().toISOString() } : o
      ),
    }));
  },

  getOrderById: (id) => get().orders.find((o) => o.id === id),

  getOrdersByStatus: (status) => get().orders.filter((o) => o.status === status),

  readyOrders: () => get().orders.filter((o) => o.status === "READY"),
}));

// ─── Customer Store ───────────────────────────────────────────────────────────

interface CustomerStore {
  customers: Customer[];
  findByPhone: (phone: string) => Customer | null;
  addCustomer: (data: Omit<Customer, "id" | "createdAt" | "totalOrders" | "totalSpent" | "lastVisit">) => Customer;
}

export const useCustomerStore = create<CustomerStore>()((set, get) => ({
  customers: MOCK_CUSTOMERS,

  findByPhone: (phone) =>
    get().customers.find((c) => c.phone.replace(/\s/g, "") === phone.replace(/\s/g, "")) ?? null,

  addCustomer: (data) => {
    const newCustomer: Customer = {
      ...data,
      id: `CUST${Date.now()}`,
      createdAt: new Date().toISOString(),
      totalOrders: 0,
      totalSpent: 0,
      lastVisit: new Date().toISOString().split("T")[0],
    };
    set((state) => ({ customers: [newCustomer, ...state.customers] }));
    return newCustomer;
  },
}));

// ─── Notification Store ───────────────────────────────────────────────────────

interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export const useNotificationStore = create<NotificationStore>()((set) => ({
  notifications: MOCK_NOTIFICATIONS,
  unreadCount: MOCK_NOTIFICATIONS.filter((n) => !n.read).length,

  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: state.notifications.filter((n) => !n.read && n.id !== id).length,
    })),

  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),
}));

// ─── UI Store (sidebar, active page) ─────────────────────────────────────────

interface UIStore {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (v: boolean) => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (v) => set({ sidebarOpen: v }),
    }),
    { name: "laundry-ui" }
  )
);
