"use client";

import { useState } from "react";
import {
  Save, Globe, Bell, CreditCard, Shield, Mail,
  MessageCircle, CheckCircle2, AlertCircle, Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "general",  label: "General",       icon: Globe       },
  { id: "billing",  label: "Plans & Billing",icon: CreditCard  },
  { id: "notifs",   label: "Notifications",  icon: Bell        },
  { id: "security", label: "Security",       icon: Shield      },
  { id: "email",    label: "Email / SMS",    icon: Mail        },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}

function Input({ defaultValue, placeholder, type = "text" }: { defaultValue?: string; placeholder?: string; type?: string }) {
  return (
    <input type={type} defaultValue={defaultValue} placeholder={placeholder}
      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] focus:ring-4 focus:ring-blue-500/15 transition-all" />
  );
}

function Toggle({ label, sub, defaultChecked = false }: { label: string; sub: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={cn(
          "relative w-11 h-6 rounded-full transition-colors flex-shrink-0",
          on ? "bg-[#1A3A8F]" : "bg-slate-200"
        )}
      >
        <span className={cn(
          "absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform",
          on ? "translate-x-5" : "translate-x-0"
        )} />
      </button>
    </div>
  );
}

export default function SuperAdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1000px] space-y-5">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Platform Settings</h1>
        <p className="text-slate-500 text-sm">Configure The Salavai Laundry platform preferences</p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-white rounded-xl border border-slate-200 p-1.5 overflow-x-auto">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
              activeTab === id ? "bg-[#1A3A8F] text-white shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            )}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">

        {/* ── General ── */}
        {activeTab === "general" && (
          <>
            <div>
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#1A3A8F]" /> Platform Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Platform Name"><Input defaultValue="The Salavai Laundry" /></Field>
                <Field label="Support Email"><Input defaultValue="support@salavai.in" type="email" /></Field>
                <Field label="Billing Contact"><Input defaultValue="billing@salavai.in" type="email" /></Field>
                <Field label="Support Phone"><Input defaultValue="+91 9876500000" /></Field>
                <Field label="Website URL"><Input defaultValue="https://salavai.in" /></Field>
                <Field label="Registered Address">
                  <input defaultValue="Chennai, Tamil Nadu, India"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] transition-all" />
                </Field>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#1A3A8F]" /> Onboarding Settings
              </h3>
              <div className="space-y-0">
                <Toggle label="Auto-approve new registrations" sub="Skip manual review — not recommended for production" defaultChecked={false} />
                <Toggle label="Send welcome email on approval" sub="Email shop owners immediately after approval" defaultChecked={true} />
                <Toggle label="Require GST verification" sub="Verify GST number before activating account" defaultChecked={false} />
                <Toggle label="Trial period enabled" sub="Give all new registrations a 14-day free trial" defaultChecked={true} />
              </div>
            </div>
          </>
        )}

        {/* ── Billing ── */}
        {activeTab === "billing" && (
          <>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#1A3A8F]" /> Plans & Pricing
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { name: "Starter",      monthly: "999",  yearly: "9990",  color: "#0D9488" },
                { name: "Professional", monthly: "2499", yearly: "24990", color: "#1A3A8F", popular: true },
                { name: "Enterprise",   monthly: "5999", yearly: "59990", color: "#C0392B" },
              ].map(({ name, monthly, yearly, color, popular }) => (
                <div key={name} className={cn("border-2 rounded-xl p-4", popular ? "border-[#1A3A8F]" : "border-slate-200")}>
                  {popular && <span className="block text-[10px] font-bold text-[#1A3A8F] uppercase tracking-widest mb-2">Most Popular</span>}
                  <p className="font-bold text-slate-900 text-base mb-3">{name}</p>
                  <div className="space-y-3">
                    <Field label="Monthly Price (₹)">
                      <input type="number" defaultValue={monthly}
                        className="w-full px-3 py-2.5 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] transition-all" />
                    </Field>
                    <Field label="Yearly Price (₹)">
                      <input type="number" defaultValue={yearly}
                        className="w-full px-3 py-2.5 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] transition-all" />
                    </Field>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-2 space-y-0 border-t border-slate-100">
              <Toggle label="Enable yearly billing discount" sub="Offer 2 months free on yearly plan" defaultChecked={true} />
              <Toggle label="Accept UPI payments" sub="Enable Razorpay/PayU for subscriptions" defaultChecked={true} />
              <Toggle label="Send payment failure alerts" sub="Notify admin when subscription payment fails" defaultChecked={true} />
              <Toggle label="Auto-suspend on payment failure" sub="Suspend account after 7 days of failed payment" defaultChecked={false} />
            </div>
          </>
        )}

        {/* ── Notifications ── */}
        {activeTab === "notifs" && (
          <>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#1A3A8F]" /> Admin Notifications
            </h3>
            <div className="space-y-0">
              <Toggle label="New company registration"         sub="Alert when a new shop registers"                          defaultChecked={true}  />
              <Toggle label="Pending approval reminder"        sub="Daily digest of companies waiting for approval"           defaultChecked={true}  />
              <Toggle label="Payment received"                 sub="Alert on every successful subscription payment"           defaultChecked={true}  />
              <Toggle label="Payment failed"                   sub="Immediate alert on payment failure"                       defaultChecked={true}  />
              <Toggle label="Company suspended"               sub="Notify when a company account is suspended"                defaultChecked={false} />
              <Toggle label="New company admin login"          sub="Alert on first login from a new company admin"            defaultChecked={false} />
              <Toggle label="Weekly platform summary"          sub="Weekly digest of signups, revenue and order volume"       defaultChecked={true}  />
            </div>
          </>
        )}

        {/* ── Security ── */}
        {activeTab === "security" && (
          <>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#1A3A8F]" /> Security Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <Field label="Session timeout (minutes)"><Input defaultValue="60" type="number" /></Field>
              <Field label="Max login attempts"><Input defaultValue="5" type="number" /></Field>
              <Field label="Password min length"><Input defaultValue="8" type="number" /></Field>
              <Field label="JWT secret rotation (days)"><Input defaultValue="30" type="number" /></Field>
            </div>
            <div className="space-y-0 border-t border-slate-100 pt-4">
              <Toggle label="Two-factor authentication for Super Admin" sub="Require OTP on every super admin login"              defaultChecked={false} />
              <Toggle label="Force HTTPS"                               sub="Redirect all HTTP requests to HTTPS"                  defaultChecked={true}  />
              <Toggle label="IP allowlist for admin panel"              sub="Only allow access from whitelisted IP addresses"      defaultChecked={false} />
              <Toggle label="Audit log"                                 sub="Log all admin actions with timestamp and IP"          defaultChecked={true}  />
              <Toggle label="Password reset on first login"             sub="Force new users to change password on first login"    defaultChecked={true}  />
            </div>
          </>
        )}

        {/* ── Email / SMS ── */}
        {activeTab === "email" && (
          <>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1A3A8F]" /> Email Configuration (SMTP)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <Field label="SMTP Host"><Input defaultValue="smtp.gmail.com" /></Field>
              <Field label="SMTP Port"><Input defaultValue="587" type="number" /></Field>
              <Field label="SMTP Username"><Input defaultValue="noreply@salavai.in" /></Field>
              <Field label="SMTP Password"><Input defaultValue="••••••••••••" type="password" /></Field>
              <Field label="From Name"><Input defaultValue="The Salavai Laundry" /></Field>
              <Field label="From Email"><Input defaultValue="noreply@salavai.in" type="email" /></Field>
            </div>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2 border-t border-slate-100 pt-4">
              <MessageCircle className="w-4 h-4 text-green-600" /> WhatsApp & SMS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
              <Field label="WhatsApp Business API Token"><Input placeholder="Enter Meta API token" /></Field>
              <Field label="Twilio Account SID"><Input placeholder="ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX" /></Field>
              <Field label="Twilio Auth Token"><Input placeholder="Enter Twilio auth token" /></Field>
              <Field label="Default SMS From Number"><Input placeholder="+91XXXXXXXXXX" /></Field>
            </div>
            <div className="space-y-0 border-t border-slate-100 pt-4">
              <Toggle label="WhatsApp invoice automation"  sub="Auto-send invoice via WhatsApp on new order"      defaultChecked={true}  />
              <Toggle label="SMS pickup reminder"          sub="SMS customer when order is ready for pickup"      defaultChecked={true}  />
              <Toggle label="Payment confirmation SMS"     sub="Send SMS on successful payment collection"        defaultChecked={false} />
            </div>
          </>
        )}
      </div>

      {/* Save button */}
      <div className="flex items-center gap-4">
        <button onClick={handleSave}
          className="flex items-center gap-2 bg-[#1A3A8F] hover:bg-[#142d70] text-white font-bold px-6 py-3 rounded-xl transition-all active:scale-[0.98] text-sm shadow-md shadow-blue-900/20">
          <Save className="w-4 h-4" />
          Save Settings
        </button>
        {saved && (
          <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            Settings saved successfully!
          </div>
        )}
      </div>
    </div>
  );
}
