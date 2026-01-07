import { Badge } from "@/components/ui/badge";
import { BookingStatus, TransferStatus } from "@/lib/mockData";

type StatusType = BookingStatus | TransferStatus | "open" | "completed";

export function StatusBadge({ status }: { status: StatusType }) {
  const normalized = status.toLowerCase();

  const variant = (() => {
    if (normalized === "upcoming") return "secondary";
    if (normalized === "running") return "default";
    if (normalized === "past") return "outline";
    if (normalized === "sent") return "secondary";
    if (normalized === "transfer completed") return "default";
    if (normalized === "vendor payments completed") return "outline";
    if (normalized === "open") return "secondary";
    return "default";
  })();

  return (
    <Badge variant={variant} className="capitalize">
      {status}
    </Badge>
  );
}



