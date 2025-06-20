import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { MapPin, AlertTriangle, CheckCircle } from "lucide-react";

interface AreaData {
  name: string;
  usage: string;
  isHighUsage?: boolean;
}

interface AreaUsageProps {
  title: string;
  areas: AreaData[];
  statusLabel?: string;
  statusValue?: string;
  className?: string;
}

export function AreaUsage({ title, areas, statusLabel, statusValue, className }: AreaUsageProps) {
  return (
    <Card className={cn("glass-card p-6 flex flex-col gap-2 shadow-xl backdrop-blur-lg", className)}>
      <CardHeader className="pb-2 flex flex-row items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 dark:bg-[#0077B6]/30">
          <MapPin className="w-5 h-5 text-[#0077B6] dark:text-[#CAF0F8]" />
        </div>
        <CardTitle className="text-base font-extrabold text-[#0077B6] dark:text-[#CAF0F8] tracking-wide">
          {title}
        </CardTitle>
        <span className="ml-auto text-xs font-semibold text-[#00B4D8] dark:text-[#90e0ef] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/40 px-2 py-0.5 rounded-lg">
          Total Areas: {areas.length}
        </span>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="divide-y divide-[#00B4D8]/10 dark:divide-[#CAF0F8]/10">
          {areas.map((area, i) => (
            <div
              key={i}
              className={cn(
                "flex justify-between items-center py-3 px-2 rounded-xl transition-all duration-300 mb-2 first:mt-0 last:mb-0",
                area.isHighUsage
                  ? "bg-[#FF6B6B]/10 shadow-md border border-[#FF6B6B]/30"
                  : "bg-white/60 dark:bg-[#212529]/40 shadow-sm border border-[#00B4D8]/10"
              )}
            >
              <span className="font-medium text-[#495057] dark:text-[#F8F9FA] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00B4D8] dark:text-[#CAF0F8] opacity-60" />
                {area.name}
                {area.isHighUsage && (
                  <span className="ml-1 flex items-center">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#FF6B6B] animate-pulse mr-1" />
                    <span className="text-xs text-[#FF6B6B] font-semibold">High</span>
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "font-bold text-sm px-3 py-1 rounded-full shadow-sm border border-transparent transition-colors duration-200",
                  area.isHighUsage
                    ? "bg-[#FF6B6B]/10 text-[#FF6B6B] border-[#FF6B6B]/40"
                    : "bg-[#00B4D8]/10 text-[#0077B6] dark:text-[#CAF0F8] border-[#00B4D8]/20"
                )}
              >
                {area.usage}
              </span>
            </div>
          ))}
        </div>
        {statusLabel && (
          <div className="mt-4 pt-2 border-t border-[#00B4D8]/20 dark:border-[#00B4D8]/40 flex flex-col gap-2">
            <div className="font-semibold text-[#212529] dark:text-[#F8F9FA] flex items-center gap-2">
              {statusValue === "Abnormal water usage" ? (
                <AlertTriangle className="w-4 h-4 text-[#FF6B6B]" />
              ) : (
                <CheckCircle className="w-4 h-4 text-[#00B4D8]" />
              )}
              {statusLabel}:
            </div>
            <div
              className={cn(
                "py-1 px-4 text-xs font-bold rounded-full w-fit shadow-sm border border-transparent",
                statusValue === "Abnormal water usage"
                  ? "bg-[#FF6B6B]/10 text-[#FF6B6B] border-[#FF6B6B]/40"
                  : "bg-[#00B4D8]/10 text-[#00B4D8] border-[#00B4D8]/20"
              )}
            >
              {statusValue}
            </div>
          </div>
        )}
        <button
          className="mt-4 self-end px-5 py-2 rounded-lg bg-[#00B4D8] hover:bg-[#0077B6] text-white font-bold shadow-lg transition-colors duration-200 text-sm tracking-wide"
          type="button"
        >
          See more
        </button>
      </CardContent>
    </Card>
  );
}
