"use client";
export const dynamic = "force-dynamic";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Sparkles,
  Crown,
  Store,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

type LoginRole = "COMPANY_ADMIN" | "SUPERADMIN";

const ROLE_OPTIONS: {
  id: LoginRole;
  icon: React.ElementType;
  label: string;
  desc: string;
  demo: { email: string; password: string };
  accentClass: string;
}[] = [
  {
    id: "COMPANY_ADMIN",
    icon: Store,
    label: "Shop Admin",
    desc: "Manage your laundry shop",
    demo: {
      email: "rajan@sparkle.in",
      password: "Admin@123",
    },
    accentClass: "border-teal-500 bg-teal-50",
  },
  {
    id: "SUPERADMIN",
    icon: Crown,
    label: "Super Admin",
    desc: "Platform management",
    demo: {
      email: "superadmin@laundrysaas.in",
      password: "Admin@123",
    },
    accentClass: "border-indigo-500 bg-indigo-50",
  },
];

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoading } = useAuthStore();

  const [role, setRole] = useState<LoginRole>("COMPANY_ADMIN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  const selectedRole = ROLE_OPTIONS.find((r) => r.id === role)!;

  const fillDemo = () => {
    setEmail(selectedRole.demo.email);
    setPassword(selectedRole.demo.password);
    setError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const result = await login({ email, password, role });

    if (result.success) {
      const redirect = searchParams.get("redirect");

      if (role === "SUPERADMIN") {
        router.push(redirect ?? "/superadmin");
      } else {
        router.push(redirect ?? "/dashboard");
      }
    } else {
      setError(result.error ?? "Login failed. Please try again.");
    }
  };

  const errorFromParams = searchParams.get("error");

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-teal-50/30 to-blue-50/30">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 justify-center"
          >
            <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>

            <span className="text-xl font-extrabold text-slate-900 tracking-tight">
              LaundryOS
            </span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 p-8">
          <h1 className="text-xl font-extrabold text-slate-900 text-center mb-1">
            Welcome back
          </h1>

          <p className="text-sm text-slate-500 text-center mb-7">
            Sign in to your account
          </p>

          {/* Unauthorized error */}
          {errorFromParams === "unauthorized" && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-5">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              You are not authorized to access that page.
            </div>
          )}

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {ROLE_OPTIONS.map(({ id, icon: Icon, label, desc }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setRole(id);
                  setEmail("");
                  setPassword("");
                  setError("");
                }}
                className={cn(
                  "border-2 rounded-xl p-3.5 text-center transition-all cursor-pointer",
                  role === id
                    ? selectedRole.accentClass
                    : "border-slate-200 hover:border-slate-300"
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 mx-auto mb-1.5",
                    role === id
                      ? id === "SUPERADMIN"
                        ? "text-indigo-600"
                        : "text-teal-600"
                      : "text-slate-400"
                  )}
                />

                <p className="font-bold text-sm text-slate-800">{label}</p>

                <p className="text-[11px] text-slate-400 mt-0.5">{desc}</p>
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={cn(
                  "w-full px-4 py-3 border-2 rounded-xl text-sm outline-none transition-all",
                  error
                    ? "border-red-400 focus:border-red-400"
                    : "border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15"
                )}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={cn(
                    "w-full px-4 py-3 pr-12 border-2 rounded-xl text-sm outline-none transition-all",
                    error
                      ? "border-red-400 focus:border-red-400"
                      : "border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15"
                  )}
                />

                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPwd ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Demo credentials */}
            <button
              type="button"
              onClick={fillDemo}
              className="w-full flex items-center gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 hover:bg-slate-100 transition-colors text-left"
            >
              <CheckCircle className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />

              <span className="text-slate-500">
                <span className="font-semibold">
                  Demo credentials:
                </span>{" "}
                <code className="font-mono">
                  {selectedRole.demo.email}
                </code>{" "}
                / <code className="font-mono">Admin@123</code>

                <span className="text-teal-600 font-semibold ml-1">
                  ↑ Click to fill
                </span>
              </span>
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full py-3.5 rounded-xl font-bold text-white transition-all active:scale-[0.98] text-sm",
                role === "SUPERADMIN"
                  ? "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20 shadow-md"
                  : "bg-teal-600 hover:bg-teal-700 shadow-teal-500/20 shadow-md",
                isLoading && "opacity-60 cursor-not-allowed"
              )}
            >
              {isLoading
                ? "Signing in…"
                : role === "SUPERADMIN"
                ? "Sign In as Super Admin →"
                : "Sign In →"}
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                href="/auth/register"
                className="text-teal-600 font-semibold hover:text-teal-700"
              >
                Register your shop
              </Link>
            </p>

            <Link
              href="/auth/forgot-password"
              className="text-xs text-slate-400 hover:text-slate-600 mt-1.5 block"
            >
              Forgot your password?
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          <Link
            href="/"
            className="hover:text-slate-600 transition-colors"
          >
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}