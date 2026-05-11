// ─── Roles ────────────────────────────────────────────────────────────────────

export type UserRole = "SUPERADMIN" | "COMPANY_ADMIN" | "SUPERVISOR" | "RECEPTIONIST" | "WORKER";

// ─── Session ──────────────────────────────────────────────────────────────────

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId?: string;     // null for SUPERADMIN
  companyName?: string;
  avatar?: string;
  token: string;
  expiresAt: string;
}

// ─── Company / Tenant ─────────────────────────────────────────────────────────

export type CompanyStatus = "PENDING" | "ACTIVE" | "SUSPENDED" | "TRIAL";
export type PlanId = "STARTER" | "PROFESSIONAL" | "ENTERPRISE";

export interface Company {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  gstNumber?: string;
  logoUrl?: string;
  branches: number;
  plan: PlanId;
  status: CompanyStatus;
  createdAt: string;
  approvedAt?: string;
  suspendedAt?: string;
  suspendReason?: string;
  totalOrders: number;
  totalRevenue: number;
  trialEndsAt?: string;
}

// ─── Plan ─────────────────────────────────────────────────────────────────────

export interface Plan {
  id: PlanId;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  maxBranches: number;
  maxUsersPerBranch: number;
  features: string[];
  isPopular?: boolean;
}

// ─── Platform User ────────────────────────────────────────────────────────────

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  companyId?: string;
  companyName?: string;
  isActive: boolean;
  createdAt: string;
  lastLoginAt?: string;
  passwordHash?: string; // server-side only — never send to client
}

// ─── Auth Forms ───────────────────────────────────────────────────────────────

export interface LoginFormValues {
  email: string;
  password: string;
  role: "SUPERADMIN" | "COMPANY_ADMIN";
}

export interface RegisterFormValues {
  // Step 1 — Shop info
  shopName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  gstNumber?: string;
  branches: string;
  // Step 2 — Plan
  plan: PlanId;
  billingCycle: "MONTHLY" | "YEARLY";
  // Step 3 — Account
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface ForgotPasswordFormValues {
  email: string;
}

export interface ResetPasswordFormValues {
  token: string;
  password: string;
  confirmPassword: string;
}

// ─── API responses ────────────────────────────────────────────────────────────

export interface AuthResponse {
  success: boolean;
  user?: SessionUser;
  error?: string;
  message?: string;
}

export interface RegisterResponse {
  success: boolean;
  companyId?: string;
  message?: string;
  error?: string;
}

// ─── Superadmin Stats ─────────────────────────────────────────────────────────

export interface PlatformStats {
  totalCompanies: number;
  activeCompanies: number;
  pendingApprovals: number;
  suspendedCompanies: number;
  totalUsers: number;
  mrr: number;           // Monthly Recurring Revenue
  arr: number;           // Annual Run Rate
  totalOrders: number;
  churnRate: number;
  newSignupsThisMonth: number;
}
