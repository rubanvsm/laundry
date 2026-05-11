"use client";

import { Plus, Minus } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { SERVICES } from "@/lib/mock-data";
import type { ServiceType } from "@/types";

interface SelectedItem {
  serviceId: ServiceType;
  quantity: number;
}

interface ServiceSelectorProps {
  selected: SelectedItem[];
  onAdd: (serviceId: ServiceType) => void;
  onUpdateQty: (serviceId: ServiceType, qty: number) => void;
  onRemove: (serviceId: ServiceType) => void;
}

export function ServiceSelector({ selected, onAdd, onUpdateQty, onRemove }: ServiceSelectorProps) {
  const getQty = (id: ServiceType) =>
    selected.find((s) => s.serviceId === id)?.quantity ?? 0;

  return (
    <div>
      <p className="text-sm font-semibold text-slate-700 mb-3">
        Select Services{" "}
        <span className="text-slate-400 font-normal">(tap to add, +/− to adjust quantity)</span>
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {SERVICES.map((service) => {
          const qty = getQty(service.id);
          const isSelected = qty > 0;

          return (
            <div
              key={service.id}
              onClick={() => !isSelected && onAdd(service.id)}
              className={cn(
                "relative border-2 rounded-xl p-3.5 transition-all duration-150",
                isSelected
                  ? "border-teal-500 bg-teal-50 cursor-default"
                  : "border-slate-200 bg-white cursor-pointer hover:border-teal-300 hover:bg-teal-50/50 active:scale-[0.97]"
              )}
            >
              {/* Icon & name */}
              <div className="text-2xl mb-2">{service.icon}</div>
              <p className="font-semibold text-sm text-slate-900 leading-tight">{service.name}</p>
              <p className="text-teal-700 font-bold text-base mt-0.5">
                {formatCurrency(service.pricePerUnit)}
              </p>
              <p className="text-[11px] text-slate-400">{service.unit}</p>

              {/* Express tag */}
              {service.expressAvailable && (
                <span className="absolute top-2 right-2 text-[9px] font-bold text-orange-600 bg-orange-50 border border-orange-200 px-1.5 py-0.5 rounded-full">
                  ⚡ Express
                </span>
              )}

              {/* Quantity controls */}
              {isSelected && (
                <div
                  className="flex items-center justify-between mt-3 bg-white rounded-lg border border-teal-200 p-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => qty === 1 ? onRemove(service.id) : onUpdateQty(service.id, qty - 1)}
                    className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors active:scale-95"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-teal-700 text-base min-w-[20px] text-center">
                    {qty}
                  </span>
                  <button
                    onClick={() => onUpdateQty(service.id, qty + 1)}
                    className="w-8 h-8 rounded-md bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center transition-colors active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
