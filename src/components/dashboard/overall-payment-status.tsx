import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CheckCircle, XCircle } from "lucide-react";

interface OverallPaymentStatusProps {
  successful?: number;
  failed?: number;
  className?: string;
}

export function OverallPaymentStatus({ successful = 120, failed = 8, className }: OverallPaymentStatusProps) {
  const total = successful + failed;
  const successPercent = total ? Math.round((successful / total) * 100) : 0;
  const failPercent = total ? Math.round((failed / total) * 100) : 0;

  return (
    <Card className={cn("glass-card shadow-xl backdrop-blur-lg", className)}>
      <CardHeader className="pb-1 flex flex-row items-center gap-2 min-h-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#38b000]/20 shadow-md">
          <CheckCircle className="w-5 h-5 text-[#38b000]" />
        </div>
        <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
          Overall Payment Status
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-3 pb-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-[#38b000]" />
            <span className="font-semibold text-[#38b000]">{successful} Successful</span>
          </div>
          <div className="flex items-center gap-1">
            <XCircle className="w-4 h-4 text-[#d90429]" />
            <span className="font-semibold text-[#d90429]">{failed} Failed</span>
          </div>
        </div>
        <div className="w-full h-3 bg-[#CAF0F8] dark:bg-[#212529] rounded-full overflow-hidden shadow-inner mt-2">
          <div
            className="h-full bg-[#38b000] transition-all duration-500"
            style={{ width: `${successPercent}%` }}
          />
          <div
            className="h-full bg-[#d90429] transition-all duration-500"
            style={{ width: `${failPercent}%`, marginLeft: `${successPercent}%`, position: 'relative', top: '-12px' }}
          />
        </div>
        <div className="flex justify-between text-xs font-semibold mt-1">
          <span className="text-[#38b000]">{successPercent}% Success</span>
          <span className="text-[#d90429]">{failPercent}% Failed</span>
        </div>
      </CardContent>
    </Card>
  );
}
