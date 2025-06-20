
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MapOverviewProps {
  title: string;
  imageSrc: string;
  className?: string;
}

export function MapOverview({ title, imageSrc, className }: MapOverviewProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-primary">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-md border">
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
