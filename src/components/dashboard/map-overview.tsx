import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MapOverviewProps {
  title: string;
  imageSrc: string;
  className?: string;
}

export function MapOverview({ title, imageSrc, className }: MapOverviewProps) {
  return (
    <Card className={cn("glass-card p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-md border border-[#00B4D8]/20 dark:border-[#00B4D8]/40">
          <img
            src={imageSrc}
            alt="Map Overview"
            className="w-full h-auto object-cover"
          />
        </div>
      </CardContent>
    </Card>
  );
}
