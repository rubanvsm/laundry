import { cn, formatDateTime, ORDER_STATUS_LABELS, ORDER_STATUS_DOT } from "@/lib/utils";
import type { TimelineEvent } from "@/types";

interface OrderTimelineProps {
  events: TimelineEvent[];
}

export function OrderTimeline({ events }: OrderTimelineProps) {
  return (
    <div className="space-y-0">
      {events.map((event, idx) => {
        const isLast = idx === events.length - 1;
        return (
          <div key={event.id} className="flex gap-3">
            {/* Dot + line */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-3 h-3 rounded-full border-2 border-white mt-1 flex-shrink-0",
                  ORDER_STATUS_DOT[event.stage]
                )}
              />
              {!isLast && (
                <div className="w-0.5 flex-1 bg-slate-200 my-1" />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-4", isLast ? "" : "")}>
              <p className="text-sm font-semibold text-slate-800">
                {ORDER_STATUS_LABELS[event.stage]}
              </p>
              {event.note && (
                <p className="text-xs text-slate-500 mt-0.5">{event.note}</p>
              )}
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[11px] text-slate-400">
                  {formatDateTime(event.timestamp)}
                </p>
                {event.doneBy && (
                  <>
                    <span className="text-slate-300">·</span>
                    <p className="text-[11px] text-slate-400">{event.doneBy}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
