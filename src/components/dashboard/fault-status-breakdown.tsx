import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AlertCircle, Loader2, CheckCircle } from "lucide-react";

interface FaultStatus {
  label: string;
  count: number;
  color: string;
  icon: React.ReactNode;
}

interface FaultStatusBreakdownProps {
  statuses?: FaultStatus[];
  className?: string;
}

const defaultStatuses: FaultStatus[] = [
  {
    label: "New",
    count: 8,
    color: "bg-[#FFD60A]/20 text-[#FFD60A]",
    icon: <AlertCircle className="w-5 h-5 text-[#FFD60A]" />,
  },
  {
    label: "In Progress",
    count: 3,
    color: "bg-[#00B4D8]/20 text-[#00B4D8]",
    icon: <Loader2 className="w-5 h-5 text-[#00B4D8] animate-spin" />,
  },
  {
    label: "Resolved",
    count: 15,
    color: "bg-[#38b000]/20 text-[#38b000]",
    icon: <CheckCircle className="w-5 h-5 text-[#38b000]" />,
  },
];

export function FaultStatusBreakdown({ statuses = defaultStatuses, className }: FaultStatusBreakdownProps) {
  return (
    <Card className={cn("glass-card shadow-xl backdrop-blur-lg", className)}>
      <CardHeader className="pb-1 flex flex-row items-center gap-2 min-h-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FFD60A]/20 shadow-md">
          <AlertCircle className="w-5 h-5 text-[#FFD60A]" />
        </div>
        <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
          Fault Status Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-3 pb-3">
        {statuses.map((status) => (
          <div key={status.label} className={cn("flex items-center gap-3 p-2 rounded-lg", status.color)}>
            {status.icon}
            <span className="font-semibold flex-1 text-[#495057] dark:text-[#F8F9FA]">{status.label}</span>
            <span className="font-bold text-lg">{status.count}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
