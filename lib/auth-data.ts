import type { Company, Plan, PlatformUser, PlatformStats } from "@/types/auth";

// ─── Plans ────────────────────────────────────────────────────────────────────

export const PLANS: Plan[] = [
  {
    id: "STARTER",
    name: "Starter",
    priceMonthly: 999,
    priceYearly: 9990,
    maxBranches: 1,
    maxUsersPerBranch: 5,
    features: [
      "1 branch",
      "Up to 200 orders/month",
      "Basic reports",
      "WhatsApp invoice",
      "Email support",
    ],
  },
  {
    id: "PROFESSIONAL",
    name: "Professional",
    priceMonthly: 2499,
    priceYearly: 24990,
    maxBranches: 3,
    maxUsersPerBranch: 15,
    features: [
      "Up to 3 branches",
      "Unlimited orders",
      "Advanced analytics",
      "WhatsApp automation",
      "Staff management",
      "Priority support",
    ],
    isPopular: true,
  },
  {
    id: "ENTERPRISE",
    name: "Enterprise",
    priceMonthly: 5999,
    priceYearly: 59990,
    maxBranches: 999,
    maxUsersPerBranch: 999,
    features: [
      "Unlimited branches",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee",
      "Custom reports",
      "API access",
      "24/7 phone support",
    ],
  },
];

// ─── Companies ────────────────────────────────────────────────────────────────

export const MOCK_COMPANIES: Company[] = [
  {
    id: "C001",
    name: "The Salavai Laundry",
    ownerName: "Rajan Pillai",
    email: "rajan@salavai.in",
    phone: "9876543210",
    city: "Bangalore",
    state: "Karnataka",
    branches: 2,
    plan: "PROFESSIONAL",
    status: "ACTIVE",
    createdAt: "2025-01-15",
    approvedAt: "2025-01-16",
    totalOrders: 1248,
    totalRevenue: 312000,
  },
  {
    id: "C002",
    name: "FreshWash Hub",
    ownerName: "Priya Shah",
    email: "priya@freshwash.in",
    phone: "9123456789",
    city: "Mumbai",
    state: "Maharashtra",
    branches: 1,
    plan: "STARTER",
    status: "ACTIVE",
    createdAt: "2025-02-20",
    approvedAt: "2025-02-21",
    totalOrders: 432,
    totalRevenue: 89000,
  },
  {
    id: "C003",
    name: "CleanPro Services",
    ownerName: "Arjun Kumar",
    email: "arjun@cleanpro.in",
    phone: "9988776655",
    city: "Chennai",
    state: "Tamil Nadu",
    gstNumber: "33GGGGG1314R9Z6",
    branches: 5,
    plan: "ENTERPRISE",
    status: "ACTIVE",
    createdAt: "2024-12-01",
    approvedAt: "2024-12-02",
    totalOrders: 3201,
    totalRevenue: 920000,
  },
  {
    id: "C004",
    name: "QuickDry Laundry",
    ownerName: "Meera Reddy",
    email: "meera@quickdry.in",
    phone: "9765432100",
    city: "Hyderabad",
    state: "Telangana",
    branches: 1,
    plan: "PROFESSIONAL",
    status: "PENDING",
    createdAt: "2025-05-01",
    totalOrders: 0,
    totalRevenue: 0,
    trialEndsAt: "2025-05-15",
  },
  {
    id: "C005",
    name: "ShineBright Co.",
    ownerName: "Vikram Singh",
    email: "vikram@shinebright.in",
    phone: "9543210000",
    city: "Pune",
    state: "Maharashtra",
    branches: 1,
    plan: "STARTER",
    status: "SUSPENDED",
    createdAt: "2025-03-10",
    approvedAt: "2025-03-11",
    suspendedAt: "2025-04-15",
    suspendReason: "Payment overdue for 30 days",
    totalOrders: 89,
    totalRevenue: 18000,
  },
  {
    id: "C006",
    name: "NeatFolds Express",
    ownerName: "Kavya Nair",
    email: "kavya@neatfolds.in",
    phone: "9432100000",
    city: "Delhi",
    state: "Delhi",
    branches: 2,
    plan: "PROFESSIONAL",
    status: "PENDING",
    createdAt: "2025-05-02",
    totalOrders: 0,
    totalRevenue: 0,
  },
];

// ─── Platform Users ───────────────────────────────────────────────────────────

export const MOCK_PLATFORM_USERS: PlatformUser[] = [
  {
    id: "SA001",
    name: "Super Admin",
    email: "superadmin@salavai.in",
    phone: "9000000000",
    role: "SUPERADMIN",
    isActive: true,
    createdAt: "2024-01-01",
    lastLoginAt: new Date().toISOString(),
  },
  {
    id: "ADM001",
    name: "Rajan Pillai",
    email: "rajan@salavai.in",
    phone: "9876543210",
    role: "COMPANY_ADMIN",
    companyId: "C001",
    companyName: "The Salavai Laundry",
    isActive: true,
    createdAt: "2025-01-15",
    lastLoginAt: new Date().toISOString(),
  },
  {
    id: "STF001",
    name: "Kavya Menon",
    email: "kavya@salavai.in",
    phone: "9876500002",
    role: "RECEPTIONIST",
    companyId: "C001",
    companyName: "The Salavai Laundry",
    isActive: true,
    createdAt: "2025-01-20",
  },
];

// ─── Platform Stats ───────────────────────────────────────────────────────────

export const PLATFORM_STATS: PlatformStats = {
  totalCompanies: MOCK_COMPANIES.length,
  activeCompanies: MOCK_COMPANIES.filter((c) => c.status === "ACTIVE").length,
  pendingApprovals: MOCK_COMPANIES.filter((c) => c.status === "PENDING").length,
  suspendedCompanies: MOCK_COMPANIES.filter((c) => c.status === "SUSPENDED").length,
  totalUsers: MOCK_PLATFORM_USERS.length,
  mrr: MOCK_COMPANIES.filter((c) => c.status === "ACTIVE").reduce((s, c) => {
    const plan = PLANS.find((p) => p.id === c.plan);
    return s + (plan?.priceMonthly ?? 0);
  }, 0),
  arr: 0, // calculated below
  totalOrders: MOCK_COMPANIES.reduce((s, c) => s + c.totalOrders, 0),
  churnRate: 3.2,
  newSignupsThisMonth: 2,
};
PLATFORM_STATS.arr = PLATFORM_STATS.mrr * 12;

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getCompanyById(id: string): Company | null {
  return MOCK_COMPANIES.find((c) => c.id === id) ?? null;
}

export function getPlanById(id: string): Plan | null {
  return PLANS.find((p) => p.id === id) ?? null;
}

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal",
];
