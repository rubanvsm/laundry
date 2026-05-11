"use client";

import { useState } from "react";
import { Search, CheckCircle, XCircle, RotateCcw, Eye, UserPlus } from "lucide-react";
import { MOCK_COMPANIES } from "@/lib/auth-data";
import { formatCurrency, formatDate, getAvatarColor } from "@/lib/utils";
import type { Company, CompanyStatus } from "@/types/auth";
import { cn } from "@/lib/utils";

const STATUS_BADGE: Record<CompanyStatus, string> = {
  ACTIVE: "bg-green-50 text-green-700 border-green-200",
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  SUSPENDED: "bg-red-50 text-red-700 border-red-200",
  TRIAL: "bg-blue-50 text-blue-700 border-blue-200",
};

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [filter, setFilter] = useState<CompanyStatus | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<Company | null>(null);

  const approve = (id: string) =>
    setCompanies((cs) => cs.map((c) => c.id === id ? { ...c, status: "ACTIVE", approvedAt: new Date().toISOString() } : c));
  const suspend = (id: string) =>
    setCompanies((cs) => cs.map((c) => c.id === id ? { ...c, status: "SUSPENDED", suspendedAt: new Date().toISOString() } : c));
  const reactivate = (id: string) =>
    setCompanies((cs) => cs.map((c) => c.id === id ? { ...c, status: "ACTIVE" } : c));

  const filtered = companies.filter((c) => {
    const matchStatus = filter === "ALL" || c.status === filter;
    const matchSearch = !search || [c.name, c.ownerName, c.city, c.email]
      .some((v) => v.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });

  const tabs: { k: CompanyStatus | "ALL"; l: string }[] = [
    { k: "ALL", l: `All (${companies.length})` },
    { k: "ACTIVE", l: `Active (${companies.filter(c => c.status === "ACTIVE").length})` },
    { k: "PENDING", l: `Pending ⚠ (${companies.filter(c => c.status === "PENDING").length})` },
    { k: "SUSPENDED", l: `Suspended (${companies.filter(c => c.status === "SUSPENDED").length})` },
  ];

  return (
    <div className="space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Company Management</h1>
          <p className="text-slate-500 text-sm">{companies.length} registered companies</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-all">
          <UserPlus className="w-4 h-4" /> Add Company
        </button>
      </div>

      {/* Search + tabs */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, owner, city…"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 transition-all"
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {tabs.map(({ k, l }) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                filter === k ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              {["Company", "Plan", "City", "Status", "Orders", "Revenue", "Joined", "Actions"].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-slate-50 border-b border-slate-100">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-16 text-slate-400">
                  <p className="text-3xl mb-2">🏢</p>
                  <p className="font-semibold">No companies found</p>
                </td>
              </tr>
            ) : filtered.map((company) => (
              <tr key={company.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: getAvatarColor(company.name) }}>
                      {company.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{company.name}</p>
                      <p className="text-[11px] text-slate-400">{company.ownerName} · {company.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className={cn("text-xs font-bold", company.plan === "ENTERPRISE" ? "text-indigo-600" : company.plan === "PROFESSIONAL" ? "text-teal-600" : "text-slate-500")}>
                    {company.plan}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-sm text-slate-600">{company.city}</td>
                <td className="px-4 py-3.5">
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border", STATUS_BADGE[company.status])}>
                    {company.status}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-sm text-slate-600">{company.totalOrders.toLocaleString()}</td>
                <td className="px-4 py-3.5 text-sm font-semibold text-slate-700">
                  {company.totalRevenue > 0 ? formatCurrency(company.totalRevenue) : "—"}
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-400">{formatDate(company.createdAt)}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    {company.status === "PENDING" && (
                      <button onClick={() => approve(company.id)} className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all">
                        <CheckCircle className="w-3 h-3" /> Approve
                      </button>
                    )}
                    {company.status === "ACTIVE" && (
                      <button onClick={() => suspend(company.id)} className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all">
                        <XCircle className="w-3 h-3" /> Suspend
                      </button>
                    )}
                    {company.status === "SUSPENDED" && (
                      <button onClick={() => reactivate(company.id)} className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all">
                        <RotateCcw className="w-3 h-3" /> Reactivate
                      </button>
                    )}
                    <button onClick={() => setModal(company)} className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl p-7 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-lg" style={{ background: getAvatarColor(modal.name) }}>
                {modal.name[0]}
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">{modal.name}</h3>
                <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-full border", STATUS_BADGE[modal.status])}>
                  {modal.status}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { l: "Owner", v: modal.ownerName }, { l: "Email", v: modal.email },
                { l: "Phone", v: modal.phone }, { l: "City", v: modal.city },
                { l: "State", v: modal.state }, { l: "Plan", v: modal.plan },
                { l: "Branches", v: String(modal.branches) }, { l: "Joined", v: formatDate(modal.createdAt) },
                { l: "Orders", v: modal.totalOrders.toLocaleString() },
                { l: "Revenue", v: modal.totalRevenue > 0 ? formatCurrency(modal.totalRevenue) : "₹0" },
              ].map(({ l, v }) => (
                <div key={l} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">{l}</p>
                  <p className="text-sm font-semibold text-slate-800 truncate">{v}</p>
                </div>
              ))}
            </div>
            {modal.suspendReason && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 text-xs text-red-700">
                <strong>Suspension reason:</strong> {modal.suspendReason}
              </div>
            )}
            <div className="flex gap-2">
              {modal.status === "PENDING" && <button onClick={() => { approve(modal.id); setModal(null); }} className="flex-1 py-2.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl text-sm transition-all">✓ Approve</button>}
              {modal.status === "ACTIVE" && <button onClick={() => { suspend(modal.id); setModal(null); }} className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl text-sm transition-all">✗ Suspend</button>}
              {modal.status === "SUSPENDED" && <button onClick={() => { reactivate(modal.id); setModal(null); }} className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-sm transition-all">Reactivate</button>}
              <button onClick={() => setModal(null)} className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
