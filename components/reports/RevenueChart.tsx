"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts";
import { formatCurrencyCompact } from "@/lib/utils";
import { REVENUE_DATA, SERVICE_STATS } from "@/lib/mock-data";

const COLORS = ["#0D9488", "#3B82F6", "#F97316", "#8B5CF6"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="font-bold text-slate-700 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ color: entry.color }} className="font-medium">
          {entry.name}: {
            entry.name === "Revenue"
              ? `₹${entry.value.toLocaleString("en-IN")}`
              : entry.value
          }
        </p>
      ))}
    </div>
  );
};

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={REVENUE_DATA} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false}
          tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F8FAFC" }} />
        <Bar dataKey="revenue" name="Revenue" fill="#0D9488" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function OrderTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={REVENUE_DATA}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone" dataKey="orders" name="Orders" stroke="#3B82F6"
          strokeWidth={2.5} dot={{ fill: "#3B82F6", r: 4, strokeWidth: 2, stroke: "#fff" }}
          activeDot={{ r: 6 }}
        />
        <Line
          type="monotone" dataKey="expressOrders" name="Express" stroke="#F97316"
          strokeWidth={2} strokeDasharray="4 2" dot={{ fill: "#F97316", r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function ServiceBreakdownChart() {
  return (
    <div className="flex gap-6 items-center">
      <div className="flex-shrink-0">
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie
              data={SERVICE_STATS}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={72}
              dataKey="percentage"
              paddingAngle={3}
            >
              {SERVICE_STATS.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => `${v}%`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-3">
        {SERVICE_STATS.map((s, i) => (
          <div key={s.serviceId}>
            <div className="flex justify-between text-sm mb-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                <span className="text-slate-700 font-medium">{s.serviceName}</span>
              </div>
              <span className="font-bold" style={{ color: COLORS[i] }}>{s.percentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${s.percentage}%`, background: COLORS[i] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
