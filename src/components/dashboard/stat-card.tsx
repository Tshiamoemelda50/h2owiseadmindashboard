import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Users, Info } from "lucide-react";
import { useState, useEffect } from "react";

interface StatCardProps {
  title: string;
  value: string;
  className?: string;
}

// Simple count-up animation hook
function useCountUp(target: number, duration = 1000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(interval);
  }, [target, duration]);
  return count;
}

export function StatCard({ title, value, className }: StatCardProps) {
  // Optionally, parse value for two stats (e.g., total and active users)
  const [total, active] = value.split(/\s+/);
  const totalNum = parseInt(total.replace(/[^\d]/g, ""), 10) || 0;
  const activeNum = parseInt((active || "").replace(/[^\d]/g, ""), 10) || 0;
  const animatedTotal = useCountUp(totalNum);
  const animatedActive = useCountUp(activeNum);
  return (
    <Card className={cn("glass-card overflow-hidden p-3 flex flex-col justify-start relative min-h-0", className)}>
      {/* Watermark icon */}
      <Users className="absolute right-3 top-3 w-12 h-12 text-[#00B4D8]/10 dark:text-[#CAF0F8]/10 pointer-events-none select-none" />
      <CardHeader className="pb-1 flex flex-row items-center gap-2 min-h-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 dark:bg-[#0077B6]/30 shadow-md">
          <Users className="w-5 h-5 text-[#0077B6] dark:text-[#CAF0F8]" />
        </div>
        <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
          {title}
          <span className="ml-1 group relative cursor-pointer">
            <Info className="w-3 h-3 text-[#00B4D8] dark:text-[#90e0ef] opacity-70" />
            <span className="absolute left-5 top-1 z-10 hidden group-hover:block bg-white dark:bg-[#212529] text-xs text-[#0077B6] dark:text-[#CAF0F8] px-2 py-1 rounded shadow-lg border border-[#00B4D8]/20 dark:border-[#00B4D8]/40 min-w-[120px]">
              Total = all users, Active = currently online
            </span>
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-0 p-0 min-h-0">
        <div className="flex items-end gap-2">
          <span className="text-4xl font-extrabold text-[#0077B6] dark:text-[#CAF0F8] drop-shadow">
            {animatedTotal.toLocaleString()}
          </span>
          {active && (
            <span className="text-base font-bold text-[#00B4D8] dark:text-[#90e0ef] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/40 px-2 py-0.5 rounded-lg shadow-sm">
              Active: {animatedActive.toLocaleString()}
            </span>
          )}
        </div>
        {/* Remove divider and extra space below number */}
      </CardContent>
    </Card>
  );
}
