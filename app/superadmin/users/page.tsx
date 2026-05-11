"use client";

import { useState } from "react";
import {
  Search, UserPlus, Mail, Phone, Building2,
  ShieldCheck, Shield, User, MoreVertical, CheckCircle2, XCircle,
} from "lucide-react";
import { MOCK_COMPANIES, MOCK_PLATFORM_USERS } from "@/lib/auth-data";
import { formatDate, getAvatarColor, getInitials, STAFF_ROLE_COLORS } from "@/lib/utils";
import type { PlatformUser, UserRole } from "@/types/auth";
import { cn } from "@/lib/utils";

const ROLE_BADGE: Record<UserRole, string> = {
  SUPERADMIN:    "bg-indigo-50 text-indigo-700 border-indigo-200",
  COMPANY_ADMIN: "bg-teal-50   text-teal-700   border-teal-200",
  SUPERVISOR:    "bg-orange-50 text-orange-700  border-orange-200",
  RECEPTIONIST:  "bg-blue-50   text-blue-700   border-blue-200",
  WORKER:        "bg-slate-100 text-slate-600   border-slate-200",
};

const ROLE_ICON: Record<UserRole, React.ElementType> = {
  SUPERADMIN:    ShieldCheck,
  COMPANY_ADMIN: Shield,
  SUPERVISOR:    Shield,
  RECEPTIONIST:  User,
  WORKER:        User,
};

const ROLE_LABEL: Record<UserRole, string> = {
  SUPERADMIN:    "Super Admin",
  COMPANY_ADMIN: "Company Admin",
  SUPERVISOR:    "Supervisor",
  RECEPTIONIST:  "Receptionist",
  WORKER:        "Worker",
};

// Expand mock users with staff per company
const ALL_USERS: PlatformUser[] = [
  ...MOCK_PLATFORM_USERS,
  {
    id: "STF002", name: "Babu Kumar",     email: "babu@salavai.in",      phone: "9876500003",
    role: "WORKER",        companyId: "C001", companyName: "The Salavai Laundry",
    isActive: true,  createdAt: "2022-07-20",
  },
  {
    id: "STF003", name: "Priya Shah",     email: "priya@freshwash.in",   phone: "9123456789",
    role: "COMPANY_ADMIN", companyId: "C002", companyName: "FreshWash Hub",
    isActive: true,  createdAt: "2025-02-20",
  },
  {
    id: "STF004", name: "Arjun Kumar",    email: "arjun@cleanpro.in",    phone: "9988776655",
    role: "COMPANY_ADMIN", companyId: "C003", companyName: "CleanPro Services",
    isActive: true,  createdAt: "2024-12-01",
  },
  {
    id: "STF005", name: "Meera Reddy",    email: "meera@quickdry.in",    phone: "9765432100",
    role: "COMPANY_ADMIN", companyId: "C004", companyName: "QuickDry Laundry",
    isActive: false, createdAt: "2025-05-01",
  },
  {
    id: "STF006", name: "Leela Devi",     email: "leela@salavai.in",     phone: "9876500004",
    role: "WORKER",        companyId: "C001", companyName: "The Salavai Laundry",
    isActive: true,  createdAt: "2023-04-01",
  },
  {
    id: "STF007", name: "Ravi Shankar",   email: "ravi@cleanpro.in",     phone: "9988770001",
    role: "SUPERVISOR",    companyId: "C003", companyName: "CleanPro Services",
    isActive: true,  createdAt: "2024-12-10",
  },
];

type FilterRole = "ALL" | UserRole;

export default function SuperAdminUsersPage() {
  const [users, setUsers]       = useState<PlatformUser[]>(ALL_USERS);
  const [search, setSearch]     = useState("");
  const [roleFilter, setRoleFilter] = useState<FilterRole>("ALL");
  const [companyFilter, setCompanyFilter] = useState("ALL");
  const [showInvite, setShowInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: "", email: "", phone: "", role: "COMPANY_ADMIN", companyId: "" });
  const [inviteSent, setInviteSent] = useState(false);

  const toggleActive = (id: string) =>
    setUsers((us) => us.map((u) => u.id === id ? { ...u, isActive: !u.isActive } : u));

  const filtered = users.filter((u) => {
    const matchSearch = !search || [u.name, u.email, u.phone ?? "", u.companyName ?? ""]
      .some((v) => v.toLowerCase().includes(search.toLowerCase()));
    const matchRole    = roleFilter === "ALL" || u.role === roleFilter;
    const matchCompany = companyFilter === "ALL" || u.companyId === companyFilter;
    return matchSearch && matchRole && matchCompany;
  });

  const handleInvite = () => {
    const newUser: PlatformUser = {
      id: `STF${Date.now()}`,
      name: inviteForm.name,
      email: inviteForm.email,
      phone: inviteForm.phone,
      role: inviteForm.role as UserRole,
      companyId: inviteForm.companyId || undefined,
      companyName: MOCK_COMPANIES.find(c => c.id === inviteForm.companyId)?.name,
      isActive: false,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setUsers((u) => [newUser, ...u]);
    setInviteSent(true);
    setTimeout(() => { setShowInvite(false); setInviteSent(false); setInviteForm({ name: "", email: "", phone: "", role: "COMPANY_ADMIN", companyId: "" }); }, 1500);
  };

  const roleFilterTabs: { k: FilterRole; l: string }[] = [
    { k: "ALL",           l: `All (${users.length})` },
    { k: "COMPANY_ADMIN", l: `Admins (${users.filter(u => u.role === "COMPANY_ADMIN").length})` },
    { k: "SUPERVISOR",    l: `Supervisors (${users.filter(u => u.role === "SUPERVISOR").length})` },
    { k: "RECEPTIONIST",  l: `Receptionists (${users.filter(u => u.role === "RECEPTIONIST").length})` },
    { k: "WORKER",        l: `Workers (${users.filter(u => u.role === "WORKER").length})` },
  ];

  return (
    <div className="space-y-5 max-w-[1200px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">User Management</h1>
          <p className="text-slate-500 text-sm">{users.length} platform users across {MOCK_COMPANIES.length} companies</p>
        </div>
        <button
          onClick={() => setShowInvite(true)}
          className="flex items-center gap-2 bg-[#1A3A8F] hover:bg-[#142d70] text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-all"
        >
          <UserPlus className="w-4 h-4" /> Invite User
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users",   val: users.length,                                   color: "text-slate-900" },
          { label: "Active",        val: users.filter(u => u.isActive).length,            color: "text-green-600" },
          { label: "Inactive",      val: users.filter(u => !u.isActive).length,           color: "text-red-500"   },
          { label: "Company Admins",val: users.filter(u => u.role === "COMPANY_ADMIN").length, color: "text-[#1A3A8F]" },
        ].map(({ label, val, color }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{label}</p>
            <p className={`text-2xl font-extrabold mt-1 ${color}`}>{val}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, company…"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1A3A8F] transition-all"
            />
          </div>
          {/* Company filter */}
          <select
            value={companyFilter} onChange={(e) => setCompanyFilter(e.target.value)}
            className="px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1A3A8F] min-w-[180px]"
          >
            <option value="ALL">All Companies</option>
            {MOCK_COMPANIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        {/* Role tabs */}
        <div className="flex gap-1.5 flex-wrap">
          {roleFilterTabs.map(({ k, l }) => (
            <button key={k} onClick={() => setRoleFilter(k)}
              className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                roleFilter === k ? "bg-[#1A3A8F] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >{l}</button>
          ))}
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              {["User", "Role", "Company", "Contact", "Status", "Joined", "Actions"].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-slate-50 border-b border-slate-100">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-16 text-slate-400">
                <p className="text-3xl mb-2">👥</p>
                <p className="font-semibold">No users found</p>
              </td></tr>
            ) : filtered.map((user) => {
              const RoleIcon = ROLE_ICON[user.role];
              const avatarColor = getAvatarColor(user.name);
              return (
                <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-white"
                        style={{ background: avatarColor }}>
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{user.name}</p>
                        <p className="text-[11px] text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border", ROLE_BADGE[user.role])}>
                      <RoleIcon className="w-3 h-3" />
                      {ROLE_LABEL[user.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-slate-600">{user.companyName ?? <span className="text-slate-400 italic">Platform</span>}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Phone className="w-3 h-3" /> {user.phone ?? "—"}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={cn("inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border",
                      user.isActive ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"
                    )}>
                      {user.isActive ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-400">{formatDate(user.createdAt)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-2">
                      <button onClick={() => toggleActive(user.id)}
                        className={cn("text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all",
                          user.isActive
                            ? "bg-red-50 hover:bg-red-100 text-red-700 border border-red-200"
                            : "bg-green-50 hover:bg-green-100 text-green-700 border border-green-200"
                        )}>
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                      <button className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all">
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Invite modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowInvite(false)}>
          <div className="bg-white rounded-2xl p-7 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {inviteSent ? (
              <div className="text-center py-4">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="font-bold text-lg text-slate-900">Invitation Sent!</p>
                <p className="text-sm text-slate-500 mt-1">User will receive an email to set up their account.</p>
              </div>
            ) : (
              <>
                <h3 className="font-extrabold text-slate-900 text-lg mb-5">Invite New User</h3>
                <div className="space-y-4">
                  {[
                    { key: "name",  label: "Full Name *",     type: "text",  placeholder: "Rajan Pillai" },
                    { key: "email", label: "Email Address *", type: "email", placeholder: "user@shop.in"  },
                    { key: "phone", label: "Mobile Number",   type: "tel",   placeholder: "9876543210"    },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
                      <input type={type} placeholder={placeholder} value={(inviteForm as any)[key]}
                        onChange={(e) => setInviteForm(f => ({ ...f, [key]: e.target.value }))}
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] focus:ring-4 focus:ring-blue-500/15 transition-all"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Role *</label>
                    <select value={inviteForm.role} onChange={(e) => setInviteForm(f => ({ ...f, role: e.target.value }))}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] transition-all bg-white">
                      <option value="COMPANY_ADMIN">Company Admin</option>
                      <option value="SUPERVISOR">Supervisor</option>
                      <option value="RECEPTIONIST">Receptionist</option>
                      <option value="WORKER">Worker</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Company</label>
                    <select value={inviteForm.companyId} onChange={(e) => setInviteForm(f => ({ ...f, companyId: e.target.value }))}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-[#1A3A8F] transition-all bg-white">
                      <option value="">Select company…</option>
                      {MOCK_COMPANIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleInvite} disabled={!inviteForm.name || !inviteForm.email}
                    className="flex-1 py-3 bg-[#1A3A8F] hover:bg-[#142d70] text-white font-bold rounded-xl text-sm transition-all disabled:opacity-50">
                    Send Invitation
                  </button>
                  <button onClick={() => setShowInvite(false)} className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all">
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
