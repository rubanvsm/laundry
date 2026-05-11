import { cn, ORDER_STATUS_COLORS, ORDER_STATUS_LABELS, ORDER_STATUS_DOT } from "@/lib/utils";
import type { OrderStatus } from "@/types";

interface StageBadgeProps {
  status: OrderStatus;
  showDot?: boolean;
  size?: "sm" | "md";
}

export function StageBadge({ status, showDot = true, size = "md" }: StageBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold rounded-full border",
        size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1",
        ORDER_STATUS_COLORS[status]
      )}
    >
      {showDot && (
        <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", ORDER_STATUS_DOT[status])} />
      )}
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
