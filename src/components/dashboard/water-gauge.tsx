import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface WaterGaugeProps {
  title: string;
  value: string;
  percentage: number;
  subtitle?: string;
  className?: string;
}

export function WaterGauge({ title, value, percentage, subtitle, className }: WaterGaugeProps) {
  return (
    <Card className={cn("glass-card p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="relative w-28 h-28">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#00B4D8"
                strokeWidth="10"
                strokeLinecap="round"
                className="opacity-20"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#0077B6"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${percentage * 2.83} 283`}
                strokeDashoffset="0"
                className="transition-all duration-500"
                style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-2xl font-bold text-[#0077B6] dark:text-[#CAF0F8]">{value}</div>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-lg font-semibold text-[#212529] dark:text-[#F8F9FA]">{percentage}%</span>
            {subtitle && <span className="text-xs text-[#00B4D8] dark:text-[#90e0ef]">{subtitle}</span>}
          </div>
        </div>
        <Progress value={percentage} className="h-2 bg-[#CAF0F8] dark:bg-[#212529]" />
      </CardContent>
    </Card>
  );
}
