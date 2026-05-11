"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ChevronLeft, Zap, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CustomerLookup } from "@/components/new-order/CustomerLookup";
import { ServiceSelector } from "@/components/new-order/ServiceSelector";
import { useOrderStore, useCustomerStore } from "@/lib/store";
import { SERVICES } from "@/lib/mock-data";
import {
  formatCurrency, buildWhatsAppInvoiceUrl,
  calculateExpressSurcharge, getInitials, getAvatarColor,
} from "@/lib/utils";
import type { Customer, ServiceType } from "@/types";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

interface SelectedItem {
  serviceId: ServiceType;
  quantity: number;
}

const STEPS = ["Customer", "Services", "Review", "Done"];

export default function NewOrderPage() {
  const router = useRouter();
  const { addOrder } = useOrderStore();
  const { addCustomer } = useCustomerStore();

  const [step, setStep] = useState<Step>(1);
  const [phone, setPhone] = useState("");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [newName, setNewName] = useState("");
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [isExpress, setIsExpress] = useState(false);
  const [notes, setNotes] = useState("");
  const [createdOrder, setCreatedOrder] = useState<any>(null);

  // Computed totals
  const subtotal = selectedItems.reduce((acc, item) => {
    const svc = SERVICES.find((s) => s.id === item.serviceId);
    return acc + (svc ? svc.pricePerUnit * item.quantity : 0);
  }, 0);
  const expressSurcharge = isExpress ? calculateExpressSurcharge(subtotal) : 0;
  const total = subtotal + expressSurcharge;

  const handleCustomerFound = (c: Customer | null, isNew: boolean) => {
    setCustomer(c);
    setIsNewCustomer(isNew);
  };

  const handleAddService = (serviceId: ServiceType) => {
    setSelectedItems((prev) => [...prev, { serviceId, quantity: 1 }]);
  };

  const handleUpdateQty = (serviceId: ServiceType, qty: number) => {
    setSelectedItems((prev) =>
      prev.map((i) => i.serviceId === serviceId ? { ...i, quantity: qty } : i)
    );
  };

  const handleRemoveService = (serviceId: ServiceType) => {
    setSelectedItems((prev) => prev.filter((i) => i.serviceId !== serviceId));
  };

  const handleConfirm = () => {
    const effectiveCustomer = customer ?? addCustomer({
      name: newName || "Customer",
      phone,
    });

    const items = selectedItems.map((item) => {
      const svc = SERVICES.find((s) => s.id === item.serviceId)!;
      return {
        serviceId: item.serviceId,
        serviceName: svc.name,
        quantity: item.quantity,
        unitPrice: svc.pricePerUnit,
        total: svc.pricePerUnit * item.quantity,
      };
    });

    const order = addOrder({
      customer: effectiveCustomer,
      items,
      status: "RECEIVED",
      paymentStatus: "UNPAID",
      isExpress,
      subtotal,
      expressSurcharge,
      total,
      notes,
      reworkCount: 0,
    });

    setCreatedOrder(order);
    setStep(4);
  };

  const canProceed =
    (step === 1 && phone.length === 10 && (!!customer || (isNewCustomer))) ||
    (step === 2 && selectedItems.length > 0) ||
    (step === 3);

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => step === 1 ? router.push("/") : setStep((s) => (s - 1) as Step)}
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">New Order</h1>
          <p className="text-xs text-slate-400">Complete in under 60 seconds</p>
        </div>
      </div>

      {/* Step progress */}
      {step !== 4 && (
        <div className="flex items-center gap-2 mb-8">
          {STEPS.slice(0, 3).map((label, idx) => {
            const stepNum = idx + 1;
            const isDone = stepNum < step;
            const isCurrent = stepNum === step;
            return (
              <div key={label} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all",
                    isDone ? "bg-teal-500 border-teal-500 text-white"
                      : isCurrent ? "bg-white border-teal-500 text-teal-600"
                      : "bg-white border-slate-200 text-slate-400"
                  )}>
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : stepNum}
                  </div>
                  <span className={cn(
                    "text-[11px] font-medium",
                    isCurrent ? "text-teal-600" : isDone ? "text-teal-500" : "text-slate-400"
                  )}>
                    {label}
                  </span>
                </div>
                {idx < 2 && (
                  <div className={cn(
                    "flex-1 h-0.5 mx-2 mb-4 rounded-full transition-all",
                    isDone ? "bg-teal-500" : "bg-slate-200"
                  )} />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Step 1 — Customer */}
          {step === 1 && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
              <CustomerLookup
                value={phone}
                onChange={setPhone}
                onFound={handleCustomerFound}
              />
              {isNewCustomer && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter customer name"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all"
                  />
                </div>
              )}
            </div>
          )}

          {/* Step 2 — Services */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <ServiceSelector
                  selected={selectedItems}
                  onAdd={handleAddService}
                  onUpdateQty={handleUpdateQty}
                  onRemove={handleRemoveService}
                />
              </div>

              {/* Express + notes */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-orange-500" />
                      Express Delivery (+50%)
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">Priority processing, ready faster</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isExpress}
                      onChange={(e) => setIsExpress(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:ring-4 peer-focus:ring-teal-500/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">
                    Special Instructions (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g., use fragrance-free detergent, handle with care…"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 transition-all resize-none"
                  />
                </div>
              </div>

              {/* Live price summary */}
              {selectedItems.length > 0 && (
                <div className="bg-teal-600 text-white rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-teal-200 font-medium">Order Total</p>
                    <p className="text-2xl font-extrabold">{formatCurrency(total)}</p>
                    {isExpress && (
                      <p className="text-xs text-orange-300 mt-0.5">
                        ⚡ Includes {formatCurrency(expressSurcharge)} express charge
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-teal-200">{selectedItems.length} service{selectedItems.length !== 1 ? "s" : ""}</p>
                    <p className="text-sm text-teal-100">{selectedItems.reduce((a, i) => a + i.quantity, 0)} items</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3 — Review */}
          {step === 3 && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <h2 className="font-bold text-slate-900 text-base">Review Order</h2>

              {/* Customer */}
              <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3.5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: getAvatarColor(customer?.name ?? newName) + "22",
                    color: getAvatarColor(customer?.name ?? newName),
                  }}
                >
                  {getInitials(customer?.name ?? newName ?? "NC")}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{customer?.name ?? newName}</p>
                  <p className="text-sm text-slate-500">+91 {phone}</p>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2">
                {selectedItems.map((item) => {
                  const svc = SERVICES.find((s) => s.id === item.serviceId);
                  if (!svc) return null;
                  return (
                    <div key={item.serviceId} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{svc.icon}</span>
                        <div>
                          <span className="font-medium text-slate-800">{svc.name}</span>
                          <span className="text-slate-400 ml-1">× {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-semibold text-slate-700">
                        {formatCurrency(svc.pricePerUnit * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {isExpress && (
                  <div className="flex justify-between text-sm text-orange-600">
                    <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> Express (50%)</span>
                    <span>+{formatCurrency(expressSurcharge)}</span>
                  </div>
                )}
                <div className="flex justify-between font-extrabold text-base border-t border-slate-200 pt-2">
                  <span>Total</span>
                  <span className="text-teal-700">{formatCurrency(total)}</span>
                </div>
              </div>

              {notes && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
                  📝 {notes}
                </div>
              )}
            </div>
          )}

          {/* Step 4 — Success */}
          {step === 4 && createdOrder && (
            <div className="text-center py-8 space-y-6">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-scale-in">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>
              </div>

              <div>
                <p className="text-3xl font-extrabold text-slate-900">Order Confirmed!</p>
                <p className="text-slate-500 mt-1">Token number for this order:</p>
                <div className="inline-block mt-3 bg-teal-50 border-2 border-teal-200 rounded-2xl px-8 py-4">
                  <p className="text-5xl font-black text-teal-700 tracking-wider">
                    {createdOrder.tokenNumber}
                  </p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl px-6 py-4 inline-flex items-center gap-3 text-green-700">
                <MessageCircle className="w-5 h-5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-sm">WhatsApp Invoice Sent ✓</p>
                  <p className="text-xs text-green-600">Invoice delivered to +91 {phone}</p>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => {
                    setStep(1); setPhone(""); setCustomer(null);
                    setSelectedItems([]); setIsExpress(false); setNotes("");
                    setCreatedOrder(null); setIsNewCustomer(false); setNewName("");
                  }}
                  className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-all text-sm"
                >
                  + New Order
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all text-sm"
                >
                  Go to Dashboard
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Continue button */}
      {step !== 4 && (
        <div className="mt-6">
          <button
            onClick={() => step === 3 ? handleConfirm() : setStep((s) => (s + 1) as Step)}
            disabled={!canProceed}
            className={cn(
              "w-full py-4 rounded-xl font-bold text-base transition-all active:scale-[0.98]",
              canProceed
                ? "bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/20"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            )}
          >
            {step === 3 ? "✓ Confirm & Send WhatsApp Invoice" : "Continue →"}
          </button>
        </div>
      )}
    </div>
  );
}
