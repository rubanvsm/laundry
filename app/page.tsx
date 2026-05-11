"use client";
import Link from "next/link";
import { Sparkles, Zap, BarChart3, MessageCircle, Shield, Store, TrendingUp } from "lucide-react";

const FEATURES = [
  { icon: Zap, title: "60-Second Orders", desc: "Customer lookup, service selection, WhatsApp invoice — done in under a minute.", color: "text-amber-500", bg: "bg-amber-50" },
  { icon: BarChart3, title: "Live Dashboard", desc: "Track orders, revenue and staff performance in real time from any device.", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: MessageCircle, title: "WhatsApp Automation", desc: "Auto-send invoices and pickup reminders via WhatsApp — zero extra effort.", color: "text-green-500", bg: "bg-green-50" },
  { icon: Store, title: "Multi-Branch Ready", desc: "Manage multiple locations from one unified portal with a single login.", color: "text-teal-500", bg: "bg-teal-50" },
  { icon: Shield, title: "Role-Based Access", desc: "Owner, Supervisor, Receptionist and Worker roles with fine-grained permissions.", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: TrendingUp, title: "Smart Reports", desc: "Revenue trends, peak hours, repeat customers and staff productivity.", color: "text-orange-500", bg: "bg-orange-50" },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="sticky top-0 bg-slate-900/95 backdrop-blur-sm border-b border-white/10 z-50">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">LaundryOS</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-slate-400 hover:text-white text-sm font-medium transition-colors px-3 py-2">Sign In</Link>
            <Link href="/auth/register" className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all">Start Free Trial</Link>
          </div>
        </nav>
      </header>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 px-6 text-center flex-1 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">🇮🇳 Built for Indian Laundry Shops</div>
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-6 max-w-3xl">Run Your Laundry Shop <span className="text-teal-400">Like a Pro</span></h1>
        <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">The all-in-one SaaS platform trusted by 500+ laundry businesses across India. Orders, invoices, and WhatsApp — all under 60 seconds.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/auth/register" className="bg-teal-500 hover:bg-teal-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:-translate-y-0.5 shadow-lg shadow-teal-500/30">Register Your Shop →</Link>
          <Link href="/auth/login" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all border border-white/20">Sign In</Link>
        </div>
        <div className="flex items-center gap-6 mt-10 text-sm text-slate-500">
          {["14-day free trial", "No credit card required", "Cancel anytime"].map(t => (
            <span key={t} className="flex items-center gap-1.5"><span className="text-teal-400">✓</span> {t}</span>
          ))}
        </div>
      </section>
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-3">Everything you need</h2>
          <p className="text-slate-500 text-center mb-12">Purpose-built for Indian laundry operations</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => { const Icon = f.icon; return (
              <div key={f.title} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-all hover:-translate-y-0.5">
                <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4`}><Icon className={`w-5 h-5 ${f.color}`} /></div>
                <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            );})}
          </div>
        </div>
      </section>
      <section className="bg-teal-600 py-16 px-6 text-center">
        <h2 className="text-2xl font-extrabold text-white mb-3">Ready to transform your laundry shop?</h2>
        <p className="text-teal-100 mb-8">Join 500+ shops already using LaundryOS</p>
        <Link href="/auth/register" className="bg-white text-teal-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-teal-50 transition-all inline-flex">Get Started Free →</Link>
      </section>
      <footer className="bg-slate-900 text-slate-500 py-8 px-6 text-sm text-center">
        <p>© 2025 LaundryOS · Built with ❤️ for Indian laundry businesses</p>
        <div className="flex gap-4 justify-center mt-3">
          <Link href="/auth/login" className="hover:text-white">Login</Link>
          <Link href="/auth/register" className="hover:text-white">Register</Link>
        </div>
      </footer>
    </main>
  );
}
