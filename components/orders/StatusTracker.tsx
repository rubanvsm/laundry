import { cn, ORDER_STAGES, ORDER_STATUS_LABELS, ORDER_STATUS_DOT } from "@/lib/utils";
import type { OrderStatus } from "@/types";

interface StatusTrackerProps {
  currentStatus: OrderStatus;
}

const VISIBLE_STAGES: OrderStatus[] = [
  "RECEIVED", "PROCESSING", "FINISHING", "READY", "COMPLETED"
];

export function StatusTracker({ currentStatus }: StatusTrackerProps) {
  const currentIdx = VISIBLE_STAGES.indexOf(currentStatus);
  // If it's an intermediate stage not in VISIBLE_STAGES, map it
  const effectiveIdx = currentIdx === -1
    ? VISIBLE_STAGES.indexOf("PROCESSING")
    : currentIdx;

  return (
    <div className="flex items-center gap-1">
      {VISIBLE_STAGES.map((stage, idx) => {
        const isDone = idx < effectiveIdx;
        const isCurrent = idx === effectiveIdx;
        const isPending = idx > effectiveIdx;

        return (
          <div key={stage} className="flex items-center flex-1 last:flex-none">
            {/* Node */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all",
                  isDone
                    ? "bg-teal-500 border-teal-500"
                    : isCurrent
                    ? "bg-white border-teal-500 shadow-sm shadow-teal-500/30"
                    : "bg-white border-slate-200"
                )}
              >
                {isDone ? (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : isCurrent ? (
                  <span className="w-2 h-2 rounded-full bg-teal-500" />
                ) : null}
              </div>
              <span className={cn(
                "text-[9px] font-medium text-center leading-tight max-w-[44px]",
                isDone ? "text-teal-600" : isCurrent ? "text-teal-700 font-bold" : "text-slate-400"
              )}>
                {ORDER_STATUS_LABELS[stage]}
              </span>
            </div>

            {/* Connector */}
            {idx < VISIBLE_STAGES.length - 1 && (
              <div className={cn(
                "flex-1 h-0.5 mb-4 mx-1 transition-all",
                isDone ? "bg-teal-500" : "bg-slate-200"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}
