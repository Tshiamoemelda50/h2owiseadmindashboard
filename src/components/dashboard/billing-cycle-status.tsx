import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CalendarCheck2 } from "lucide-react";

interface BillingCycleStatusProps {
  billsGenerated?: number;
  billsPaid?: number;
  totalBills?: number;
  className?: string;
}

export function BillingCycleStatus({ billsGenerated = 180, billsPaid = 120, totalBills = 200, className }: BillingCycleStatusProps) {
  const generatedPercent = totalBills ? Math.round((billsGenerated / totalBills) * 100) : 0;
  const paidPercent = totalBills ? Math.round((billsPaid / totalBills) * 100) : 0;

  return (
    <Card className={cn("glass-card shadow-xl backdrop-blur-lg", className)}>
      <CardHeader className="pb-1 flex flex-row items-center gap-2 min-h-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 shadow-md">
          <CalendarCheck2 className="w-5 h-5 text-[#00B4D8]" />
        </div>
        <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
          Billing Cycle Status
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-3 pb-3">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-[#0077B6]">{billsGenerated} Generated</span>
          <span className="font-semibold text-[#38b000]">{billsPaid} Paid</span>
          <span className="font-semibold text-[#d90429]">{totalBills - billsPaid} Unpaid</span>
        </div>
        <div className="mt-2">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-[#0077B6]">{generatedPercent}% Generated</span>
            <span className="text-[#38b000]">{paidPercent}% Paid</span>
          </div>
          <Progress value={generatedPercent} className="h-2 bg-[#CAF0F8] dark:bg-[#212529] shadow-inner mb-1" />
          <Progress value={paidPercent} className="h-2 bg-[#38b000]/30 dark:bg-[#38b000]/20 shadow-inner" />
        </div>
      </CardContent>
    </Card>
  );
}
