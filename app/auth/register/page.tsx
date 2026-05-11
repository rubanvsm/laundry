"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Sparkles, AlertCircle } from "lucide-react";
import { useRegisterStore } from "@/lib/auth-store";
import { PLANS, INDIAN_STATES } from "@/lib/auth-data";
import { cn } from "@/lib/utils";

const STEP_LABELS = ["Shop Info", "Choose Plan", "Create Account"];

export default function RegisterPage() {
  const router = useRouter();
  const { step, formData, setStep, updateForm, submitRegistration } = useRegisterStore();

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const f = formData as Record<string, any>;

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!f.shopName) e.shopName = "Shop name is required";
      if (!f.ownerName) e.ownerName = "Owner name is required";
      if (!f.email || !f.email.includes("@")) e.email = "Valid email required";
      if (!f.phone || f.phone.replace(/\D/g, "").length < 10) e.phone = "Valid 10-digit mobile required";
    }
    if (s === 3) {
      if (!f.password || f.password.length < 8) e.password = "Minimum 8 characters";
      if (f.password !== f.confirmPassword) e.confirmPassword = "Passwords do not match";
      if (!f.agreeToTerms) e.agreeToTerms = "You must agree to the terms";
    }
    return e;
  };

  const next = async () => {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});

    if (step < 3) { setStep(step + 1); return; }

    setLoading(true);
    const result = await submitRegistration();
    setLoading(false);
    if (result.success) setRegistered(true);
  };

  const field = (key: string, label: string, props: any = {}) => (
    <div key={key} className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">{label}</label>
      <input
        {...props}
        value={f[key] ?? ""}
        onChange={(e: any) => updateForm({ [key]: e.target.value })}
        className={cn(
          "w-full px-4 py-3 border-2 rounded-xl text-sm outline-none transition-all",
          errors[key] ? "border-red-400" : "border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15"
        )}
      />
      {errors[key] && <span className="text-xs text-red-500 font-medium">{errors[key]}</span>}
    </div>
  );

  if (registered) return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-green-50/30 to-teal-50/30">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-10 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Registration Submitted!</h2>
        <p className="text-slate-500 text-sm mb-6">
          <strong className="text-slate-700">{f.shopName}</strong> has been registered successfully.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left text-sm text-amber-800 mb-6">
          <p className="font-bold mb-1">⏳ What happens next:</p>
          <ol className="space-y-1 list-decimal list-inside text-xs">
            <li>Our team will review your application within 24 hours</li>
            <li>You'll receive an approval email at <strong>{f.email}</strong></li>
            <li>Once approved, you can log in and start managing orders</li>
          </ol>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-xs text-green-700 mb-6 font-medium">
          ✓ Selected Plan: <strong>{PLANS.find(p => p.id === f.plan)?.name}</strong> — 14-day free trial started
        </div>
        <Link href="/auth/login" className="block w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-center transition-all">
          Go to Login →
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left panel */}
      <div className="hidden lg:flex w-[380px] flex-shrink-0 bg-gradient-to-br from-slate-900 to-slate-800 flex-col justify-between p-10">
        <div>
          <Link href="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 bg-teal-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-white font-extrabold text-lg">LaundryOS</span>
          </Link>
          <h2 className="text-2xl font-extrabold text-white mb-3">Join 500+ Laundry Shops</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Get your shop running on the most trusted laundry management platform in India.
          </p>
          <div className="space-y-3">
            {["14-day free trial, no credit card", "Setup in under 5 minutes", "WhatsApp support included", "Cancel anytime, no lock-in"].map(f => (
              <div key={f} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-5 h-5 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-teal-400" />
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
        <p className="text-slate-500 text-xs">
          Already registered?{" "}
          <Link href="/auth/login" className="text-teal-400 font-semibold hover:text-teal-300">Sign In →</Link>
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 overflow-auto flex items-start justify-center py-10 px-6">
        <div className="w-full max-w-lg">
          {/* Step bar */}
          <div className="flex items-center gap-0 mb-8">
            {STEP_LABELS.map((label, idx) => {
              const s = idx + 1;
              const isDone = s < step;
              const isCurrent = s === step;
              return (
                <div key={label} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all",
                      isDone ? "bg-teal-500 border-teal-500 text-white" : isCurrent ? "bg-white border-teal-500 text-teal-600" : "bg-white border-slate-200 text-slate-400"
                    )}>
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : s}
                    </div>
                    <span className={cn("text-[11px] font-semibold whitespace-nowrap", isCurrent ? "text-teal-600" : isDone ? "text-teal-500" : "text-slate-400")}>
                      {label}
                    </span>
                  </div>
                  {idx < STEP_LABELS.length - 1 && (
                    <div className={cn("flex-1 h-0.5 mx-2 mb-4 rounded-full", isDone ? "bg-teal-500" : "bg-slate-200")} />
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
            <h2 className="text-lg font-extrabold text-slate-900 mb-1">
              {step === 1 ? "Shop Information" : step === 2 ? "Choose Your Plan" : "Create Your Account"}
            </h2>
            <p className="text-xs text-slate-400 mb-6">Step {step} of 3</p>

            {/* Step 1 — Shop info */}
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide border-b border-slate-100 pb-2">Business Details</p>
                <div className="grid grid-cols-2 gap-4">
                  {field("shopName", "Shop Name *", { placeholder: "Sparkle Laundry" })}
                  {field("ownerName", "Owner Name *", { placeholder: "Rajan Pillai" })}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {field("email", "Email *", { type: "email", placeholder: "you@shop.in" })}
                  {field("phone", "Mobile *", { type: "tel", placeholder: "9876543210", maxLength: 10 })}
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide border-b border-slate-100 pb-2 mt-2">Location</p>
                <div className="grid grid-cols-2 gap-4">
                  {field("city", "City", { placeholder: "Bangalore" })}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">State</label>
                    <select
                      value={f.state ?? ""}
                      onChange={(e) => updateForm({ state: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all bg-white"
                    >
                      <option value="">Select state</option>
                      {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {field("gstNumber", "GST Number (optional)", { placeholder: "27XXXXX0000X1ZX" })}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">No. of Branches</label>
                    <select
                      value={f.branches ?? "1"}
                      onChange={(e) => updateForm({ branches: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all bg-white"
                    >
                      {["1", "2", "3", "4", "5+"].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 — Plan */}
            {step === 2 && (
              <div className="space-y-3">
                {PLANS.map(plan => (
                  <div
                    key={plan.id}
                    onClick={() => updateForm({ plan: plan.id })}
                    className={cn(
                      "border-2 rounded-xl p-4 cursor-pointer transition-all",
                      f.plan === plan.id
                        ? plan.id === "PROFESSIONAL" ? "border-indigo-500 bg-indigo-50" : "border-teal-500 bg-teal-50"
                        : "border-slate-200 hover:border-slate-300"
                    )}
                  >
                    {plan.isPopular && (
                      <span className="inline-block bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-2">⭐ Most Popular</span>
                    )}
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-extrabold text-slate-900">{plan.name}</p>
                        <p className={cn("text-xl font-extrabold mt-0.5", plan.id === "PROFESSIONAL" ? "text-indigo-600" : "text-teal-600")}>
                          ₹{plan.priceMonthly.toLocaleString("en-IN")}/mo
                        </p>
                      </div>
                      {f.plan === plan.id && (
                        <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white", plan.id === "PROFESSIONAL" ? "bg-indigo-600" : "bg-teal-600")}>
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                      {plan.features.map(feat => (
                        <span key={feat} className="text-xs text-slate-500 flex items-center gap-1">
                          <span className="text-green-500">✓</span> {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3 — Account */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Password *</label>
                  <div className="relative">
                    <input
                      type={showPwd ? "text" : "password"}
                      value={f.password ?? ""}
                      onChange={(e) => updateForm({ password: e.target.value })}
                      placeholder="Minimum 8 characters"
                      className={cn("w-full px-4 py-3 pr-12 border-2 rounded-xl text-sm outline-none transition-all", errors.password ? "border-red-400" : "border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15")}
                    />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <span className="text-xs text-red-500">{errors.password}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Confirm Password *</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      value={f.confirmPassword ?? ""}
                      onChange={(e) => updateForm({ confirmPassword: e.target.value })}
                      placeholder="Repeat password"
                      className={cn("w-full px-4 py-3 pr-12 border-2 rounded-xl text-sm outline-none transition-all", errors.confirmPassword ? "border-red-400" : "border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15")}
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <span className="text-xs text-red-500">{errors.confirmPassword}</span>}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-600">
                  <p className="font-bold text-slate-700 mb-1">📋 Order Summary</p>
                  <div className="space-y-0.5">
                    <p>Shop: <strong>{f.shopName || "—"}</strong></p>
                    <p>Plan: <strong>{PLANS.find(p => p.id === f.plan)?.name}</strong> — ₹{PLANS.find(p => p.id === f.plan)?.priceMonthly.toLocaleString("en-IN")}/mo</p>
                    <p>Location: {f.city}{f.state ? `, ${f.state}` : ""}</p>
                    <p>Branches: {f.branches}</p>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={f.agreeToTerms ?? false}
                    onChange={(e) => updateForm({ agreeToTerms: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded accent-teal-600"
                  />
                  <span className="text-xs text-slate-600">
                    I agree to the{" "}
                    <span className="text-teal-600 font-semibold">Terms of Service</span>{" "}
                    and{" "}
                    <span className="text-teal-600 font-semibold">Privacy Policy</span>{" "}
                    of LaundryOS
                  </span>
                </label>
                {errors.agreeToTerms && <span className="text-xs text-red-500">{errors.agreeToTerms}</span>}
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3 mt-7">
              {step > 1 && (
                <button onClick={() => { setStep(step - 1); setErrors({}); }} className="px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all text-sm">
                  ← Back
                </button>
              )}
              <button
                onClick={next}
                disabled={loading}
                className={cn(
                  "flex-1 py-3.5 font-bold text-white rounded-xl transition-all active:scale-[0.98] text-sm",
                  step === 2 && f.plan === "PROFESSIONAL"
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "bg-teal-600 hover:bg-teal-700",
                  loading && "opacity-60 cursor-not-allowed"
                )}
              >
                {loading ? "Submitting…" : step === 3 ? "Complete Registration 🎉" : "Continue →"}
              </button>
            </div>

            <p className="text-center text-xs text-slate-400 mt-4">
              Already registered?{" "}
              <Link href="/auth/login" className="text-teal-600 font-semibold">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
