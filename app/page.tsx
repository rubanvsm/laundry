"use client";
import Link from "next/link";
import Image from "next/image";
import { Zap, BarChart3, MessageCircle, Shield, Store, TrendingUp } from "lucide-react";

const FEATURES = [
  { icon: Zap,            title: "60-Second Orders",      desc: "Customer lookup, service selection, WhatsApp invoice — done in under a minute.",   color: "text-amber-500",  bg: "bg-amber-50"  },
  { icon: BarChart3,      title: "Live Dashboard",         desc: "Track orders, revenue and staff performance in real time from any device.",         color: "text-blue-600",   bg: "bg-blue-50"   },
  { icon: MessageCircle,  title: "WhatsApp Automation",    desc: "Auto-send invoices and pickup reminders via WhatsApp — zero extra effort.",          color: "text-green-600",  bg: "bg-green-50"  },
  { icon: Store,          title: "Multi-Branch Ready",     desc: "Manage multiple locations from one unified portal with a single login.",             color: "text-red-600",    bg: "bg-red-50"    },
  { icon: Shield,         title: "Role-Based Access",      desc: "Owner, Supervisor, Receptionist and Worker roles with fine-grained permissions.",    color: "text-indigo-600", bg: "bg-indigo-50" },
  { icon: TrendingUp,     title: "Smart Reports",          desc: "Revenue trends, peak hours, repeat customers and staff productivity at a glance.",   color: "text-orange-500", bg: "bg-orange-50" },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* Nav */}
      <header className="sticky top-0 bg-[#0F172A]/95 backdrop-blur-sm border-b border-white/10 z-50">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 inline-flex items-center">
  <Image src="/salavai-logo.png" alt="The Salavai Laundry" width={140} height={40} className="h-8 w-auto object-contain" />
</div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-slate-400 hover:text-white text-sm font-medium transition-colors px-3 py-2">Sign In</Link>
            <Link href="/auth/register" className="bg-[#C0392B] hover:bg-[#96291E] text-white text-sm font-bold px-4 py-2 rounded-lg transition-all">Start Free Trial</Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#1A3A8F]/80 to-[#0F172A] text-white py-24 px-6 text-center flex flex-col items-center justify-center">
        <div className="bg-white rounded-3xl px-8 py-5 mb-10 shadow-2xl shadow-blue-900/40 inline-block">
          <Image src="/salavai-logo.png" alt="The Salavai Laundry" width={320} height={96} className="object-contain h-20 w-auto" priority />
        </div>
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-200 text-xs font-semibold px-4 py-2 rounded-full mb-5">
          🇮🇳 Built for Indian Laundry Shops
        </div>
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-6 max-w-3xl">
          Run Your Laundry Shop<br />
          <span className="text-[#C0392B]">Like a Pro</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
          The all-in-one SaaS platform trusted by 500+ laundry businesses across India. Orders, invoices, and WhatsApp — all under 60 seconds.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/auth/register" className="bg-[#C0392B] hover:bg-[#96291E] text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:-translate-y-0.5 shadow-lg shadow-red-900/30">
            Register Your Shop →
          </Link>
          <Link href="/auth/login" className="bg-[#1A3A8F] hover:bg-[#142d70] text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all border border-white/20">
            Sign In
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-6 mt-10 text-sm text-slate-500 justify-center">
          {["14-day free trial", "No credit card required", "Cancel anytime"].map(t => (
            <span key={t} className="flex items-center gap-1.5"><span className="text-green-400">✓</span> {t}</span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-3">Everything you need</h2>
          <p className="text-slate-500 text-center mb-12">Purpose-built for Indian laundry operations</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => { const Icon = f.icon; return (
              <div key={f.title} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-all hover:-translate-y-0.5">
                <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            );})}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A3A8F] py-16 px-6 text-center">
        <h2 className="text-2xl font-extrabold text-white mb-3">Ready to transform your laundry shop?</h2>
        <p className="text-blue-200 mb-8">Join 500+ shops already using The Salavai Laundry platform</p>
        <Link href="/auth/register" className="bg-[#C0392B] hover:bg-[#96291E] text-white font-bold px-8 py-4 rounded-xl text-lg transition-all inline-flex">
          Get Started Free →
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-slate-500 py-8 px-6 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-1 inline-flex items-center opacity-70">
  <Image src="/salavai-logo.png" alt="The Salavai Laundry" width={110} height={33} className="h-7 w-auto object-contain" />
</div>
          <p>© 2025 The Salavai Laundry · All rights reserved</p>
          <div className="flex gap-4">
            <Link href="/auth/login"    className="hover:text-white transition-colors">Login</Link>
            <Link href="/auth/register" className="hover:text-white transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
