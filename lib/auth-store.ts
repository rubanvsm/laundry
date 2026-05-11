import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionUser, UserRole } from "@/types/auth";

// ─── Auth Store ───────────────────────────────────────────────────────────────

interface AuthStore {
  user: SessionUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  login: (credentials: { email: string; password: string; role: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  setUser: (user: SessionUser) => void;
  hasRole: (role: UserRole | UserRole[]) => boolean;
}

// ─── Mock credentials (replace with real API calls) ───────────────────────────
// SuperAdmin: username = superadminvsm, password = adminvsm
// Shop Admin: email = rajan@salavai.in, password = Admin@123

const MOCK_CREDENTIALS = [
  {
    email: "superadminvsm",   // username (not email) for superadmin
    password: "adminvsm",
    user: {
      id: "SA001",
      name: "Super Admin VSM",
      email: "superadmin@salavai.in",
      role: "SUPERADMIN" as UserRole,
      token: "mock-sa-token-xyz",
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    email: "rajan@salavai.in",
    password: "Admin@123",
    user: {
      id: "ADM001",
      name: "Rajan Pillai",
      email: "rajan@salavai.in",
      role: "COMPANY_ADMIN" as UserRole,
      companyId: "C001",
      companyName: "The Salavai Laundry",
      token: "mock-admin-token-abc",
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    email: "kavya@salavai.in",
    password: "Staff@123",
    user: {
      id: "STF001",
      name: "Kavya Menon",
      email: "kavya@salavai.in",
      role: "RECEPTIONIST" as UserRole,
      companyId: "C001",
      companyName: "The Salavai Laundry",
      token: "mock-staff-token-def",
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async ({ email, password, role }) => {
        set({ isLoading: true });

        // Simulate API call delay
        await new Promise((r) => setTimeout(r, 600));

        const match = MOCK_CREDENTIALS.find(
          (c) => c.email === email.trim().toLowerCase() && c.password === password
        );

        if (!match) {
          set({ isLoading: false });
          return { success: false, error: "Invalid email or password." };
        }

        // Role guard
        if (role === "SUPERADMIN" && match.user.role !== "SUPERADMIN") {
          set({ isLoading: false });
          return { success: false, error: "You do not have super admin access." };
        }
        if (role === "COMPANY_ADMIN" && match.user.role === "SUPERADMIN") {
          set({ isLoading: false });
          return { success: false, error: "Please use Super Admin login." };
        }

        set({ user: match.user, isAuthenticated: true, isLoading: false });
        return { success: true };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      setUser: (user) => set({ user, isAuthenticated: true }),

      hasRole: (role) => {
        const { user } = get();
        if (!user) return false;
        if (Array.isArray(role)) return role.includes(user.role);
        return user.role === role;
      },
    }),
    {
      name: "laundry-auth",
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// ─── Company Registration Store ───────────────────────────────────────────────

interface RegisterStore {
  step: number;
  formData: Partial<{
    shopName: string;
    ownerName: string;
    email: string;
    phone: string;
    city: string;
    state: string;
    gstNumber: string;
    branches: string;
    plan: string;
    billingCycle: string;
    password: string;
    confirmPassword: string;
    agreeToTerms: boolean;
  }>;
  setStep: (step: number) => void;
  updateForm: (data: Record<string, any>) => void;
  resetForm: () => void;
  submitRegistration: () => Promise<{ success: boolean; error?: string }>;
}

export const useRegisterStore = create<RegisterStore>()((set, get) => ({
  step: 1,
  formData: {
    plan: "PROFESSIONAL",
    billingCycle: "MONTHLY",
    branches: "1",
  },

  setStep: (step) => set({ step }),

  updateForm: (data) =>
    set((state) => ({ formData: { ...state.formData, ...data } })),

  resetForm: () =>
    set({ step: 1, formData: { plan: "PROFESSIONAL", billingCycle: "MONTHLY", branches: "1" } }),

  submitRegistration: async () => {
    await new Promise((r) => setTimeout(r, 800));
    // In real app: POST /api/auth/register
    return { success: true };
  },
}));
