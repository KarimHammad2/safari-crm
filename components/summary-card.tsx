import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  label: string;
  value: number | string;
  onClick?: () => void;
}

export function SummaryCard({ label, value, onClick }: SummaryCardProps) {
  return (
    <Card
      role={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "hover:border-primary/60 transition-colors",
        onClick && "cursor-pointer",
      )}
      aria-label={label}
    >
      <CardContent className="flex flex-col items-center justify-center py-5 text-center">
        <span className="sr-only">{label}</span>
        <div className="text-3xl font-semibold leading-tight">{value}</div>
      </CardContent>
    </Card>
  );
}


