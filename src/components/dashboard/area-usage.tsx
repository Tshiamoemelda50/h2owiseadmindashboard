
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
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-primary">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {areas.map((area, i) => (
            <div key={i} className="flex justify-between items-center">
              <span className="font-medium">{area.name}:</span>
              <span className={cn("font-bold", area.isHighUsage ? "text-destructive" : "")}>
                {area.usage}
              </span>
            </div>
          ))}
        </div>
        
        {statusLabel && (
          <div className="mt-6 pt-4 border-t flex flex-col gap-2">
            <div className="font-medium">{statusLabel}:</div>
            <div className={cn(
              "py-1 px-3 text-sm font-medium rounded-md w-fit",
              statusValue === "Abnormal water usage" 
                ? "bg-destructive/10 text-destructive" 
                : "bg-success/10 text-success"
            )}>
              {statusValue}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
