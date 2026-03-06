import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ScreenStatus } from "@/types/domain";

const statusMap: Record<ScreenStatus, { label: string; className: string }> = {
  live: { label: "Live", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  pending: { label: "Pending", className: "bg-amber-50 text-amber-700 border-amber-200" },
  out_of_sync: { label: "Out of Sync", className: "bg-rose-50 text-rose-700 border-rose-200" },
  offline: { label: "Offline", className: "bg-slate-200 text-slate-700 border-slate-300" },
  active_86: { label: "86 Active", className: "bg-orange-50 text-orange-700 border-orange-200" },
  override_pending: { label: "Override", className: "bg-sky-50 text-sky-700 border-sky-200" }
};

export function getStatusPresentation(status: ScreenStatus) {
  return statusMap[status];
}

interface StatusPillProps {
  status: ScreenStatus;
}

export function StatusPill({ status }: StatusPillProps) {
  const presentation = getStatusPresentation(status);

  return (
    <Badge
      variant="outline"
      className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", presentation.className)}
    >
      {presentation.label}
    </Badge>
  );
}
