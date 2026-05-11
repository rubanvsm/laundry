"use client";
export const dynamic = "force-dynamic";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Eye, EyeOff, Crown, Store, AlertCircle, CheckCircle,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

type LoginRole = "COMPANY_ADMIN" | "SUPERADMIN";

/* ─── Demo credentials matching auth-store.ts ─── */
const DEMOS: Record<LoginRole, { label: string; email: string; password: string }> = {
  COMPANY_ADMIN: {
    label: "Shop Admin demo",
    email: "rajan@salavai.in",
    password: "Admin@123",
  },
  SUPERADMIN: {
    label: "Super Admin demo",
    email: "superadminvsm",
    password: "adminvsm",
  },
};

function LoginContent() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoading } = useAuthStore();

  const [role, setRole]         = useState<LoginRole>("COMPANY_ADMIN");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd]   = useState(false);
  const [error, setError]       = useState("");

  const demo = DEMOS[role];

  const fillDemo = () => {
    setEmail(demo.email);
    setPassword(demo.password);
    setError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter your credentials.");
      return;
    }
    const result = await login({ email, password, role });
    if (result.success) {
      const redirect = searchParams.get("redirect");
      router.push(
        role === "SUPERADMIN"
          ? (redirect ?? "/superadmin")
          : (redirect ?? "/dashboard")
      );
    } else {
      setError(result.error ?? "Login failed. Please try again.");
    }
  };

  const errorFromParams = searchParams.get("error");
  const isSuper = role === "SUPERADMIN";

  return (
    <div className="min-h-screen flex bg-white">

      {/* ── Left panel (desktop only) ── */}
      <div className="hidden lg:flex w-[420px] flex-shrink-0 flex-col bg-[#0F172A] px-10 py-12 justify-between">
        <div>
          {/* Logo on white card */}
          <div className="bg-white rounded-2xl p-4 mb-10 flex items-center justify-center">
            <Image
              src="/salavai-logo.png"
              alt="The Salavai Laundry"
              width={240}
              height={72}
              className="object-contain w-auto h-14"
              priority
            />
          </div>

          <h2 className="text-2xl font-extrabold text-white mb-3 leading-snug">
            India&apos;s #1 Laundry<br />Management Platform
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Trusted by 500+ laundry businesses. Create orders, send WhatsApp
            invoices, track every garment — all in one place.
          </p>

          <div className="space-y-3">
            {[
              "60-second order creation",
              "Auto WhatsApp invoice",
              "Live order tracking",
              "Multi-branch support",
              "Role-based staff access",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-5 h-5 rounded-full bg-[#1A3A8F] flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-blue-300" />
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>

        <p className="text-slate-500 text-xs">
          © 2025 The Salavai Laundry · All rights reserved
        </p>
      </div>

      {/* ── Right panel ── */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10 bg-slate-50">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden mb-8 bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center shadow-sm">
            <Image
              src="/salavai-logo.png"
              alt="The Salavai Laundry"
              width={200}
              height={60}
              className="object-contain w-auto h-12"
              priority
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 p-8">
            <h1 className="text-xl font-extrabold text-slate-900 text-center mb-1">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500 text-center mb-7">
              Sign in to your account
            </p>

            {/* Unauthorized error banner */}
            {errorFromParams === "unauthorized" && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-5">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                You are not authorised to access that page.
              </div>
            )}

            {/* Role selector */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {(
                [
                  { id: "COMPANY_ADMIN" as LoginRole, icon: Store,  label: "Shop login",   desc: "Admin & staff" },
                  { id: "SUPERADMIN"    as LoginRole, icon: Crown,  label: "Super admin",  desc: "Platform owner" },
                ] as const
              ).map(({ id, icon: Icon, label, desc }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => { setRole(id); setEmail(""); setPassword(""); setError(""); }}
                  className={cn(
                    "border-2 rounded-xl p-3.5 text-center transition-all cursor-pointer",
                    role === id
                      ? id === "SUPERADMIN"
                        ? "border-[#1A3A8F] bg-blue-50"
                        : "border-[#C0392B] bg-red-50"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-5 h-5 mx-auto mb-1.5",
                      role === id
                        ? id === "SUPERADMIN" ? "text-[#1A3A8F]" : "text-[#C0392B]"
                        : "text-slate-400"
                    )}
                  />
                  <p className="font-bold text-sm text-slate-800">{label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{desc}</p>
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">

              {/* Email / Username field */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  {isSuper ? "Username" : "Email Address"}
                </label>
                <input
                  /* superadmin uses a username, not an email — must be type="text" */
                  type={isSuper ? "text" : "email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isSuper ? "superadminvsm" : "you@salavai.in"}
                  autoComplete={isSuper ? "username" : "email"}
                  className={cn(
                    "w-full px-4 py-3 border-2 rounded-xl text-sm outline-none transition-all",
                    error
                      ? "border-red-400 focus:border-red-400"
                      : isSuper
                      ? "border-slate-200 focus:border-[#1A3A8F] focus:ring-4 focus:ring-blue-500/15"
                      : "border-slate-200 focus:border-[#C0392B] focus:ring-4 focus:ring-red-500/15"
                  )}
                />
              </div>

              {/* Password field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">
                    Password
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={cn(
                      "w-full px-4 py-3 pr-12 border-2 rounded-xl text-sm outline-none transition-all",
                      error
                        ? "border-red-400 focus:border-red-400"
                        : isSuper
                        ? "border-slate-200 focus:border-[#1A3A8F] focus:ring-4 focus:ring-blue-500/15"
                        : "border-slate-200 focus:border-[#C0392B] focus:ring-4 focus:ring-red-500/15"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label={showPwd ? "Hide password" : "Show password"}
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Demo credentials — click to fill */}
              <button
                type="button"
                onClick={fillDemo}
                className="w-full flex items-center gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 hover:bg-slate-100 transition-colors text-left"
              >
                <CheckCircle
                  className={cn(
                    "w-3.5 h-3.5 flex-shrink-0",
                    isSuper ? "text-[#1A3A8F]" : "text-[#C0392B]"
                  )}
                />
                <span className="text-slate-500">
                  <span className="font-semibold">{demo.label}: </span>
                  <code className="font-mono">{demo.email}</code>
                  {" / "}
                  <code className="font-mono">{demo.password}</code>
                  <span
                    className={cn(
                      "font-semibold ml-1",
                      isSuper ? "text-[#1A3A8F]" : "text-[#C0392B]"
                    )}
                  >
                    ↑ Click to fill
                  </span>
                </span>
              </button>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className={cn(
                  "w-full py-3.5 rounded-xl font-bold text-white transition-all active:scale-[0.98] text-sm shadow-md",
                  isSuper
                    ? "bg-[#1A3A8F] hover:bg-[#142d70] shadow-blue-900/20"
                    : "bg-[#C0392B] hover:bg-[#96291E] shadow-red-900/20",
                  isLoading && "opacity-60 cursor-not-allowed"
                )}
              >
                {isLoading
                  ? "Signing in…"
                  : isSuper
                  ? "Sign In as Super Admin →"
                  : "Sign In →"}
              </button>
            </form>

            {/* Footer links */}
            <div className="mt-5 pt-5 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                New shop?{" "}
                <Link
                  href="/auth/register"
                  className="text-[#C0392B] font-semibold hover:text-[#96291E]"
                >
                  Register here
                </Link>
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            <Link href="/" className="hover:text-slate-600 transition-colors">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* Suspense wrapper is required because useSearchParams() needs it in Next.js 14+
   Without this Vercel will throw a build error. */
export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <Image
              src="/salavai-logo.png"
              alt="The Salavai Laundry"
              width={180}
              height={54}
              className="object-contain mx-auto mb-4"
            />
            <p className="text-sm text-slate-400">Loading…</p>
          </div>
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}