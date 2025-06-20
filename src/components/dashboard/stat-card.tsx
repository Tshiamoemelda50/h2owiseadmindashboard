import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  className?: string;
}

export function StatCard({ title, value, className }: StatCardProps) {
  return (
    <Card className={cn("glass-card overflow-hidden p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-md font-semibold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-[#212529] dark:text-[#F8F9FA]">
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
