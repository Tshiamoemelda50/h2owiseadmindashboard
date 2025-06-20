import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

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
    <Card className={cn("glass-card p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {areas.map((area, i) => (
            <div key={i} className="flex justify-between items-center">
              <span className="font-medium text-[#212529] dark:text-[#F8F9FA]">{area.name}:</span>
              <span className={cn("font-bold", area.isHighUsage ? "text-[#FF6B6B]" : "text-[#0077B6] dark:text-[#CAF0F8]")}>{area.usage}</span>
            </div>
          ))}
        </div>
        {statusLabel && (
          <div className="mt-6 pt-4 border-t border-[#00B4D8]/20 dark:border-[#00B4D8]/40 flex flex-col gap-2">
            <div className="font-medium text-[#212529] dark:text-[#F8F9FA]">{statusLabel}:</div>
            <div className={cn(
              "py-1 px-3 text-sm font-medium rounded-md w-fit",
              statusValue === "Abnormal water usage"
                ? "bg-[#FF6B6B]/10 text-[#FF6B6B]"
                : "bg-[#00B4D8]/10 text-[#00B4D8]"
            )}>
              {statusValue}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
