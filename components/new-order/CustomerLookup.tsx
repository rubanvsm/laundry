"use client";

import { useState, useEffect } from "react";
import { Phone, User, CheckCircle2, Star } from "lucide-react";
import { useCustomerStore } from "@/lib/store";
import { getInitials, getAvatarColor, formatCurrency } from "@/lib/utils";
import type { Customer } from "@/types";

interface CustomerLookupProps {
  onFound: (customer: Customer | null, isNew: boolean) => void;
  value: string;
  onChange: (phone: string) => void;
}

export function CustomerLookup({ onFound, value, onChange }: CustomerLookupProps) {
  const { findByPhone } = useCustomerStore();
  const [found, setFound] = useState<Customer | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    if (value.length === 10) {
      const customer = findByPhone(value);
      if (customer) {
        setFound(customer);
        setIsNew(false);
        onFound(customer, false);
      } else {
        setFound(null);
        setIsNew(true);
        onFound(null, true);
      }
    } else {
      setFound(null);
      setIsNew(false);
      onFound(null, false);
    }
  }, [value]);

  const initials = found ? getInitials(found.name) : null;
  const avatarColor = found ? getAvatarColor(found.name) : "#0d9488";

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Customer Mobile Number *
        </label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <span className="text-slate-500 font-medium text-sm">+91</span>
            <div className="w-px h-5 bg-slate-300" />
          </div>
          <input
            type="tel"
            maxLength={10}
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter 10-digit number"
            className="w-full pl-16 pr-12 py-4 text-xl font-bold tracking-widest border-2 border-slate-200 rounded-xl outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all placeholder:text-slate-300 placeholder:font-normal placeholder:tracking-normal"
          />
          {value.length === 10 && (
            <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-500" />
          )}
        </div>
        <p className="text-xs text-slate-400 mt-1.5">
          We'll auto-fill details for existing customers
        </p>
      </div>

      {/* Customer found */}
      {found && (
        <div className="flex items-center gap-4 p-4 bg-teal-50 border-2 border-teal-200 rounded-xl animate-fade-in">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: avatarColor + "22", color: avatarColor }}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-bold text-teal-900">{found.name}</p>
              {found.isVIP && (
                <span className="flex items-center gap-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-amber-200">
                  <Star className="w-2.5 h-2.5" /> VIP
                </span>
              )}
            </div>
            <p className="text-sm text-teal-600 mt-0.5">
              {found.totalOrders} orders · {formatCurrency(found.totalSpent)} lifetime
            </p>
          </div>
          <span className="text-xs font-semibold text-teal-600 bg-teal-100 px-2.5 py-1 rounded-full">
            Existing
          </span>
        </div>
      )}

      {/* New customer */}
      {isNew && value.length === 10 && (
        <div className="flex items-center gap-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-blue-500" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-blue-900">New Customer</p>
            <p className="text-sm text-blue-600">Will be registered on order creation</p>
          </div>
          <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2.5 py-1 rounded-full">
            New
          </span>
        </div>
      )}
    </div>
  );
}
