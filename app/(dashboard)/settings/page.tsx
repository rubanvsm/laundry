"use client";

import { useState } from "react";
import { Save, Store, Phone, Clock, MessageCircle, Bell } from "lucide-react";
import { SHOP_SETTINGS } from "@/lib/mock-data";

export default function SettingsPage() {
  const [settings, setSettings] = useState(SHOP_SETTINGS);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Section = ({ title, icon: Icon, children }: any) => (
    <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
      <h2 className="flex items-center gap-2 font-bold text-slate-800">
        <Icon className="w-4.5 h-4.5 text-teal-600" />
        {title}
      </h2>
      {children}
    </div>
  );

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );

  const Input = ({ value, onChange, ...props }: any) => (
    <input
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all"
      {...props}
    />
  );

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 text-sm">Configure your shop preferences</p>
      </div>

      <Section title="Shop Information" icon={Store}>
        <Field label="Shop Name">
          <Input
            value={settings.shopName}
            onChange={(e: any) => setSettings({ ...settings, shopName: e.target.value })}
          />
        </Field>
        <Field label="Owner Name">
          <Input
            value={settings.ownerName}
            onChange={(e: any) => setSettings({ ...settings, ownerName: e.target.value })}
          />
        </Field>
        <Field label="Address">
          <textarea
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            rows={2}
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all resize-none"
          />
        </Field>
        {settings.gstNumber !== undefined && (
          <Field label="GST Number">
            <Input
              value={settings.gstNumber}
              onChange={(e: any) => setSettings({ ...settings, gstNumber: e.target.value })}
              placeholder="27XXXXX0000X1ZX"
            />
          </Field>
        )}
      </Section>

      <Section title="Contact" icon={Phone}>
        <Field label="Phone Number">
          <Input
            value={settings.phone}
            onChange={(e: any) => setSettings({ ...settings, phone: e.target.value })}
            type="tel"
          />
        </Field>
        <Field label="WhatsApp Number">
          <Input
            value={settings.whatsappNumber}
            onChange={(e: any) => setSettings({ ...settings, whatsappNumber: e.target.value })}
            type="tel"
          />
        </Field>
      </Section>

      <Section title="Operating Hours" icon={Clock}>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Opens At">
            <Input
              type="time"
              value={settings.openTime}
              onChange={(e: any) => setSettings({ ...settings, openTime: e.target.value })}
            />
          </Field>
          <Field label="Closes At">
            <Input
              type="time"
              value={settings.closeTime}
              onChange={(e: any) => setSettings({ ...settings, closeTime: e.target.value })}
            />
          </Field>
        </div>
      </Section>

      <Section title="Notifications & Automation" icon={Bell}>
        {[
          { key: "enableWhatsappInvoice", label: "Auto WhatsApp Invoice on Order", sub: "Send invoice via WhatsApp on every new order" },
          { key: "enableSMSReminder", label: "SMS Pickup Reminder", sub: "Remind customers when order is ready" },
        ].map(({ key, label, sub }) => (
          <div key={key} className="flex items-center justify-between py-2">
            <div>
              <p className="font-semibold text-sm text-slate-800">{label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[key as keyof typeof settings] as boolean}
                onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:ring-4 peer-focus:ring-teal-500/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600" />
            </label>
          </div>
        ))}
      </Section>

      <Section title="Express Pricing" icon={MessageCircle}>
        <Field label="Express Multiplier">
          <div className="relative">
            <input
              type="number"
              min={1}
              max={3}
              step={0.1}
              value={settings.expressMultiplier}
              onChange={(e) => setSettings({ ...settings, expressMultiplier: parseFloat(e.target.value) })}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              × (currently +{Math.round((settings.expressMultiplier - 1) * 100)}%)
            </span>
          </div>
        </Field>
      </Section>

      <button
        onClick={handleSave}
        className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-base shadow-sm shadow-teal-600/20"
      >
        <Save className="w-5 h-5" />
        {saved ? "✓ Saved Successfully!" : "Save Settings"}
      </button>
    </div>
  );
}
