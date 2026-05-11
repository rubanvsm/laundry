import type {
  Order, Customer, Service, Staff, DailyRevenue,
  ServiceStats, DashboardStats, Notification, ShopSettings,
} from "@/types";

// ─── Shop Settings ────────────────────────────────────────────────────────────

export const SHOP_SETTINGS: ShopSettings = {
  shopName: "The Salavai Laundry",
  ownerName: "Rajan Pillai",
  phone: "9876500000",
  address: "Shop No. 12, MG Road, Bangalore - 560001",
  whatsappNumber: "919876500000",
  openTime: "08:00",
  closeTime: "20:00",
  currency: "INR",
  expressMultiplier: 1.5,
  enableWhatsappInvoice: true,
  enableSMSReminder: true,
};

// ─── Services ─────────────────────────────────────────────────────────────────

export const SERVICES: Service[] = [
  {
    id: "WASH_FOLD",
    name: "Wash & Fold",
    description: "Machine wash, dry, and fold neatly",
    pricePerUnit: 80,
    unit: "per kg",
    icon: "👔",
    category: "WASH",
    turnaroundHours: 24,
    expressAvailable: true,
  },
  {
    id: "DRY_CLEAN",
    name: "Dry Clean",
    description: "Professional dry cleaning for delicate fabrics",
    pricePerUnit: 250,
    unit: "per item",
    icon: "👗",
    category: "DRY",
    turnaroundHours: 48,
    expressAvailable: true,
  },
  {
    id: "IRONING",
    name: "Ironing",
    description: "Steam press & crisp ironing",
    pricePerUnit: 30,
    unit: "per item",
    icon: "👕",
    category: "IRON",
    turnaroundHours: 6,
    expressAvailable: true,
  },
  {
    id: "PREMIUM_CLEAN",
    name: "Premium Clean",
    description: "Full premium treatment with fabric care",
    pricePerUnit: 400,
    unit: "per item",
    icon: "🥻",
    category: "DRY",
    turnaroundHours: 72,
    expressAvailable: false,
  },
  {
    id: "WASH_IRON",
    name: "Wash & Iron",
    description: "Wash, dry, and steam press",
    pricePerUnit: 100,
    unit: "per kg",
    icon: "🧥",
    category: "WASH",
    turnaroundHours: 36,
    expressAvailable: true,
  },
  {
    id: "SHOE_CLEAN",
    name: "Shoe Cleaning",
    description: "Deep clean and polish for all footwear",
    pricePerUnit: 150,
    unit: "per pair",
    icon: "👟",
    category: "SPECIALTY",
    turnaroundHours: 24,
    expressAvailable: false,
  },
  {
    id: "BLANKET",
    name: "Blanket / Quilt",
    description: "Large item wash and dry",
    pricePerUnit: 350,
    unit: "per piece",
    icon: "🛏️",
    category: "WASH",
    turnaroundHours: 48,
    expressAvailable: true,
  },
  {
    id: "CURTAIN",
    name: "Curtains",
    description: "Curtain wash, dry & fold",
    pricePerUnit: 200,
    unit: "per panel",
    icon: "🪟",
    category: "WASH",
    turnaroundHours: 48,
    expressAvailable: false,
  },
];

// ─── Customers ────────────────────────────────────────────────────────────────

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "CUST001",
    name: "Priya Sharma",
    phone: "9876543210",
    email: "priya.sharma@gmail.com",
    address: "42, Indiranagar, Bangalore",
    totalOrders: 24,
    totalSpent: 8400,
    lastVisit: "2025-05-03",
    createdAt: "2024-06-15",
    isVIP: true,
  },
  {
    id: "CUST002",
    name: "Amit Kumar",
    phone: "9123456789",
    email: "amit.k@outlook.com",
    totalOrders: 18,
    totalSpent: 15200,
    lastVisit: "2025-05-02",
    createdAt: "2024-07-22",
    isVIP: true,
  },
  {
    id: "CUST003",
    name: "Sunita Patel",
    phone: "9988776655",
    totalOrders: 31,
    totalSpent: 5600,
    lastVisit: "2025-05-03",
    createdAt: "2024-04-10",
  },
  {
    id: "CUST004",
    name: "Rahul Verma",
    phone: "9765432109",
    email: "rahulv@hotmail.com",
    totalOrders: 9,
    totalSpent: 12800,
    lastVisit: "2025-05-01",
    createdAt: "2024-11-30",
  },
  {
    id: "CUST005",
    name: "Meera Reddy",
    phone: "9654321098",
    totalOrders: 42,
    totalSpent: 9200,
    lastVisit: "2025-05-03",
    createdAt: "2024-03-05",
    isVIP: true,
  },
  {
    id: "CUST006",
    name: "Vikram Singh",
    phone: "9543210987",
    totalOrders: 7,
    totalSpent: 4100,
    lastVisit: "2025-04-28",
    createdAt: "2025-01-12",
  },
  {
    id: "CUST007",
    name: "Deepa Nair",
    phone: "9432109876",
    email: "deepa.nair@gmail.com",
    totalOrders: 15,
    totalSpent: 6700,
    lastVisit: "2025-04-30",
    createdAt: "2024-08-18",
  },
];

// ─── Orders ───────────────────────────────────────────────────────────────────

export const MOCK_ORDERS: Order[] = [
  {
    id: "LND001",
    tokenNumber: "LND001",
    customer: MOCK_CUSTOMERS[0],
    items: [
      { serviceId: "WASH_FOLD", serviceName: "Wash & Fold", quantity: 3, unitPrice: 80, total: 240 },
      { serviceId: "IRONING", serviceName: "Ironing", quantity: 4, unitPrice: 30, total: 120 },
    ],
    status: "RECEIVED",
    paymentStatus: "UNPAID",
    isExpress: false,
    subtotal: 360,
    expressSurcharge: 0,
    total: 360,
    notes: "Please use fragrance-free detergent",
    createdAt: "2025-05-03T09:30:00",
    updatedAt: "2025-05-03T09:30:00",
    estimatedReady: "2025-05-04T17:00:00",
    timeline: [
      { id: "TL001", stage: "RECEIVED", timestamp: "2025-05-03T09:30:00", doneBy: "Kavya Menon" },
    ],
    reworkCount: 0,
  },
  {
    id: "LND002",
    tokenNumber: "LND002",
    customer: MOCK_CUSTOMERS[1],
    items: [
      { serviceId: "DRY_CLEAN", serviceName: "Dry Clean", quantity: 2, unitPrice: 250, total: 500 },
      { serviceId: "PREMIUM_CLEAN", serviceName: "Premium Clean", quantity: 1, unitPrice: 400, total: 400 },
    ],
    status: "PROCESSING",
    paymentStatus: "UNPAID",
    isExpress: true,
    subtotal: 900,
    expressSurcharge: 450,
    total: 1350,
    createdAt: "2025-05-03T08:00:00",
    updatedAt: "2025-05-03T10:15:00",
    estimatedReady: "2025-05-04T10:00:00",
    timeline: [
      { id: "TL002", stage: "RECEIVED", timestamp: "2025-05-03T08:00:00", doneBy: "Kavya Menon" },
      { id: "TL003", stage: "SORTING", timestamp: "2025-05-03T08:30:00", doneBy: "Babu Kumar" },
      { id: "TL004", stage: "PROCESSING", timestamp: "2025-05-03T09:00:00", doneBy: "Leela Devi" },
    ],
    reworkCount: 0,
  },
  {
    id: "LND003",
    tokenNumber: "LND003",
    customer: MOCK_CUSTOMERS[2],
    items: [
      { serviceId: "IRONING", serviceName: "Ironing", quantity: 6, unitPrice: 30, total: 180 },
    ],
    status: "READY",
    paymentStatus: "PAID",
    isExpress: false,
    subtotal: 180,
    expressSurcharge: 0,
    total: 180,
    createdAt: "2025-05-02T15:00:00",
    updatedAt: "2025-05-03T07:00:00",
    estimatedReady: "2025-05-03T10:00:00",
    timeline: [
      { id: "TL005", stage: "RECEIVED", timestamp: "2025-05-02T15:00:00", doneBy: "Kavya Menon" },
      { id: "TL006", stage: "SORTING", timestamp: "2025-05-02T15:30:00", doneBy: "Babu Kumar" },
      { id: "TL007", stage: "PROCESSING", timestamp: "2025-05-02T16:00:00", doneBy: "Leela Devi" },
      { id: "TL008", stage: "FINISHING", timestamp: "2025-05-02T19:00:00", doneBy: "Babu Kumar" },
      { id: "TL009", stage: "READY", timestamp: "2025-05-03T07:00:00", doneBy: "Rajan Pillai", note: "Quality checked ✓" },
    ],
    reworkCount: 0,
  },
  {
    id: "LND004",
    tokenNumber: "LND004",
    customer: MOCK_CUSTOMERS[3],
    items: [
      { serviceId: "PREMIUM_CLEAN", serviceName: "Premium Clean", quantity: 2, unitPrice: 400, total: 800 },
      { serviceId: "DRY_CLEAN", serviceName: "Dry Clean", quantity: 1, unitPrice: 250, total: 250 },
    ],
    status: "PROCESSING",
    paymentStatus: "UNPAID",
    isExpress: true,
    subtotal: 1050,
    expressSurcharge: 525,
    total: 1575,
    createdAt: "2025-05-03T07:30:00",
    updatedAt: "2025-05-03T09:00:00",
    timeline: [
      { id: "TL010", stage: "RECEIVED", timestamp: "2025-05-03T07:30:00", doneBy: "Kavya Menon" },
      { id: "TL011", stage: "SORTING", timestamp: "2025-05-03T08:00:00", doneBy: "Babu Kumar" },
      { id: "TL012", stage: "PROCESSING", timestamp: "2025-05-03T09:00:00", doneBy: "Leela Devi" },
    ],
    reworkCount: 1,
  },
  {
    id: "LND005",
    tokenNumber: "LND005",
    customer: MOCK_CUSTOMERS[4],
    items: [
      { serviceId: "WASH_IRON", serviceName: "Wash & Iron", quantity: 4, unitPrice: 100, total: 400 },
      { serviceId: "IRONING", serviceName: "Ironing", quantity: 2, unitPrice: 30, total: 60 },
    ],
    status: "RECEIVED",
    paymentStatus: "UNPAID",
    isExpress: false,
    subtotal: 460,
    expressSurcharge: 0,
    total: 460,
    createdAt: "2025-05-03T10:45:00",
    updatedAt: "2025-05-03T10:45:00",
    timeline: [
      { id: "TL013", stage: "RECEIVED", timestamp: "2025-05-03T10:45:00", doneBy: "Kavya Menon" },
    ],
    reworkCount: 0,
  },
  {
    id: "LND006",
    tokenNumber: "LND006",
    customer: MOCK_CUSTOMERS[5],
    items: [
      { serviceId: "DRY_CLEAN", serviceName: "Dry Clean", quantity: 2, unitPrice: 250, total: 500 },
    ],
    status: "READY",
    paymentStatus: "UNPAID",
    isExpress: true,
    subtotal: 500,
    expressSurcharge: 250,
    total: 750,
    createdAt: "2025-05-02T11:00:00",
    updatedAt: "2025-05-03T06:30:00",
    timeline: [
      { id: "TL014", stage: "RECEIVED", timestamp: "2025-05-02T11:00:00", doneBy: "Kavya Menon" },
      { id: "TL015", stage: "PROCESSING", timestamp: "2025-05-02T12:00:00", doneBy: "Babu Kumar" },
      { id: "TL016", stage: "READY", timestamp: "2025-05-03T06:30:00", doneBy: "Rajan Pillai" },
    ],
    reworkCount: 0,
  },
  {
    id: "LND007",
    tokenNumber: "LND007",
    customer: MOCK_CUSTOMERS[6],
    items: [
      { serviceId: "WASH_FOLD", serviceName: "Wash & Fold", quantity: 3, unitPrice: 80, total: 240 },
    ],
    status: "COMPLETED",
    paymentStatus: "PAID",
    isExpress: false,
    subtotal: 240,
    expressSurcharge: 0,
    total: 240,
    createdAt: "2025-05-01T14:00:00",
    updatedAt: "2025-05-02T17:00:00",
    timeline: [
      { id: "TL017", stage: "RECEIVED", timestamp: "2025-05-01T14:00:00", doneBy: "Kavya Menon" },
      { id: "TL018", stage: "PROCESSING", timestamp: "2025-05-01T15:00:00", doneBy: "Babu Kumar" },
      { id: "TL019", stage: "READY", timestamp: "2025-05-02T09:00:00", doneBy: "Rajan Pillai" },
      { id: "TL020", stage: "COMPLETED", timestamp: "2025-05-02T17:00:00", doneBy: "Kavya Menon" },
    ],
    reworkCount: 0,
  },
];

// ─── Staff ────────────────────────────────────────────────────────────────────

export const MOCK_STAFF: Staff[] = [
  {
    id: "STAFF001",
    name: "Rajan Pillai",
    phone: "9876500001",
    role: "SUPERVISOR",
    joinedAt: "2022-03-15",
    ordersCompleted: 1420,
    rating: 4.8,
    isActive: true,
    shift: "08:00 - 17:00",
  },
  {
    id: "STAFF002",
    name: "Kavya Menon",
    phone: "9876500002",
    role: "RECEPTIONIST",
    joinedAt: "2023-01-10",
    ordersCompleted: 890,
    rating: 4.9,
    isActive: true,
    shift: "09:00 - 18:00",
  },
  {
    id: "STAFF003",
    name: "Babu Kumar",
    phone: "9876500003",
    role: "WORKER",
    joinedAt: "2022-07-20",
    ordersCompleted: 2030,
    rating: 4.6,
    isActive: true,
    shift: "07:00 - 16:00",
  },
  {
    id: "STAFF004",
    name: "Leela Devi",
    phone: "9876500004",
    role: "WORKER",
    joinedAt: "2023-04-01",
    ordersCompleted: 1780,
    rating: 4.7,
    isActive: true,
    shift: "10:00 - 19:00",
  },
  {
    id: "STAFF005",
    name: "Mohammed Irfan",
    phone: "9876500005",
    role: "WORKER",
    joinedAt: "2024-02-14",
    ordersCompleted: 540,
    rating: 4.5,
    isActive: false,
    shift: "08:00 - 17:00",
  },
];

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export const DASHBOARD_STATS: DashboardStats = {
  todayRevenue: 51800,
  todayOrders: 48,
  pendingPayments: 7,
  pendingPaymentsAmount: 18940,
  readyForPickup: 9,
  activeOrders: 23,
  revenueChangePercent: 12,
  ordersChangePercent: 8,
};

// ─── Revenue Data ─────────────────────────────────────────────────────────────

export const REVENUE_DATA: DailyRevenue[] = [
  { date: "2025-04-27", day: "Sun", revenue: 38000, orders: 41, expressOrders: 8 },
  { date: "2025-04-28", day: "Mon", revenue: 24200, orders: 18, expressOrders: 3 },
  { date: "2025-04-29", day: "Tue", revenue: 35800, orders: 24, expressOrders: 6 },
  { date: "2025-04-30", day: "Wed", revenue: 28900, orders: 21, expressOrders: 4 },
  { date: "2025-05-01", day: "Thu", revenue: 42200, orders: 30, expressOrders: 9 },
  { date: "2025-05-02", day: "Fri", revenue: 46400, orders: 35, expressOrders: 11 },
  { date: "2025-05-03", day: "Sat", revenue: 51800, orders: 48, expressOrders: 14 },
];

// ─── Service Stats ────────────────────────────────────────────────────────────

export const SERVICE_STATS: ServiceStats[] = [
  { serviceId: "WASH_FOLD", serviceName: "Wash & Fold", count: 82, revenue: 19680, percentage: 38 },
  { serviceId: "DRY_CLEAN", serviceName: "Dry Clean", count: 48, revenue: 14400, percentage: 28 },
  { serviceId: "IRONING", serviceName: "Ironing", count: 134, revenue: 4020, percentage: 20 },
  { serviceId: "PREMIUM_CLEAN", serviceName: "Premium Clean", count: 18, revenue: 7200, percentage: 14 },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "NOTIF001",
    type: "ORDER_READY",
    title: "Order Ready for Pickup",
    message: "Vikram Singh's dry clean (LND006) is ready.",
    timestamp: "2025-05-03T10:30:00",
    read: false,
    orderId: "LND006",
  },
  {
    id: "NOTIF002",
    type: "PAYMENT_DUE",
    title: "Payment Reminder Needed",
    message: "Rahul Verma has ₹1,575 pending. Send WhatsApp reminder?",
    timestamp: "2025-05-03T09:00:00",
    read: false,
    orderId: "LND004",
  },
  {
    id: "NOTIF003",
    type: "NEW_ORDER",
    title: "New Order Received",
    message: "Meera Reddy dropped 8 items for Wash & Iron.",
    timestamp: "2025-05-03T08:45:00",
    read: true,
    orderId: "LND005",
  },
];

// ─── Lookup helpers ───────────────────────────────────────────────────────────

export function findCustomerByPhone(phone: string): Customer | null {
  return MOCK_CUSTOMERS.find((c) => c.phone === phone) ?? null;
}

export function getServiceById(id: string): Service | null {
  return SERVICES.find((s) => s.id === id) ?? null;
}

export function getOrdersByStatus(status: string): Order[] {
  return MOCK_ORDERS.filter((o) => o.status === status);
}

export function generateTokenNumber(): string {
  const num = Math.floor(Math.random() * 900) + 100;
  return `LND${num}`;
}
