import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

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
    <Card className={cn("glass-card p-4 flex flex-col gap-2", className)}>
      <CardHeader className="pb-2 flex flex-row items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 dark:bg-[#0077B6]/30">
          <MapPin className="w-5 h-5 text-[#0077B6] dark:text-[#CAF0F8]" />
        </div>
        <CardTitle className="text-base font-bold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
        <span className="ml-auto text-xs font-semibold text-[#00B4D8] dark:text-[#90e0ef] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/40 px-2 py-0.5 rounded-lg">
          Total Areas: {areas.length}
        </span>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="divide-y divide-[#00B4D8]/10 dark:divide-[#CAF0F8]/10">
          {areas.map((area, i) => (
            <div key={i} className="flex justify-between items-center py-2 first:pt-0 last:pb-0">
              <span className="font-normal text-[#495057] dark:text-[#F8F9FA] flex items-center gap-1">
                <MapPin className="w-4 h-4 text-[#00B4D8] dark:text-[#CAF0F8] opacity-60" />
                {area.name}
              </span>
              <span className={cn(
                "font-bold text-sm px-2 py-0.5 rounded-md",
                area.isHighUsage
                  ? "bg-[#FF6B6B]/10 text-[#FF6B6B]"
                  : "bg-[#00B4D8]/10 text-[#0077B6] dark:text-[#CAF0F8]"
              )}>
                {area.usage}
              </span>
            </div>
          ))}
        </div>
        {statusLabel && (
          <div className="mt-4 pt-2 border-t border-[#00B4D8]/20 dark:border-[#00B4D8]/40 flex flex-col gap-2">
            <div className="font-medium text-[#212529] dark:text-[#F8F9FA]">{statusLabel}:</div>
            <div className={cn(
              "py-1 px-3 text-xs font-semibold rounded-md w-fit",
              statusValue === "Abnormal water usage"
                ? "bg-[#FF6B6B]/10 text-[#FF6B6B]"
                : "bg-[#00B4D8]/10 text-[#00B4D8]"
            )}>
              {statusValue}
            </div>
          </div>
        )}
        <button
          className="mt-4 self-end px-4 py-1.5 rounded-lg bg-[#00B4D8] hover:bg-[#0077B6] text-white font-semibold shadow transition-colors duration-200 text-sm"
          type="button"
        >
          See more
        </button>
      </CardContent>
    </Card>
  );
}
