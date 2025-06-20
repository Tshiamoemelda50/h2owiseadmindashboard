import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Droplet } from "lucide-react";

interface WaterGaugeProps {
  title: string;
  value: string;
  percentage: number;
  subtitle?: string;
  className?: string;
}

function getGaugeColor(percentage: number) {
  if (percentage < 50) return "#38b000"; // green
  if (percentage < 80) return "#ffd60a"; // yellow
  return "#d90429"; // red
}

function getStatusLabel(percentage: number) {
  if (percentage < 50) return "Normal";
  if (percentage < 80) return "Warning";
  return "Critical";
}

export function WaterGauge({ title, value, percentage, subtitle, className }: WaterGaugeProps) {
  const gaugeColor = getGaugeColor(percentage);
  const statusLabel = getStatusLabel(percentage);
  const statusIcon =
    percentage < 80 ? (
      <CheckCircle className="w-4 h-4 mr-1 text-[#38b000]" />
    ) : (
      <AlertTriangle className="w-4 h-4 mr-1 text-[#d90429]" />
    );
  return (
    <Card className={cn("glass-card shadow-xl backdrop-blur-lg", className)}>
      <CardHeader className="pb-1 flex flex-row items-center gap-2 min-h-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 dark:bg-[#0077B6]/30 shadow-md">
          <Droplet className="w-5 h-5 text-[#0077B6] dark:text-[#CAF0F8]" />
        </div>
        <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 px-3 pb-3">
        <div className="flex flex-row items-center gap-4 justify-between">
          {/* Gauge */}
          <div className="relative w-20 h-20 flex-shrink-0">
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
                stroke={gaugeColor}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${percentage * 2.83} 283`}
                strokeDashoffset="0"
                className="transition-all duration-700"
                style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
              />
              {/* Water fill effect */}
              <defs>
                <linearGradient id="water-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#90e0ef" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#0077B6" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <ellipse
                cx="50"
                cy={100 - percentage * 0.8}
                rx="38"
                ry="12"
                fill="url(#water-gradient)"
                opacity="0.7"
              />
            </svg>
          </div>
          {/* Value and Status */}
          <div className="flex flex-col items-start gap-2 flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-[#0077B6] dark:text-[#CAF0F8] drop-shadow-lg whitespace-nowrap">
                {value}
              </span>
              <span className="text-sm font-semibold text-[#495057] dark:text-[#F8F9FA] bg-white/60 dark:bg-[#212529]/60 px-2 py-0.5 rounded-full shadow-sm ml-2">
                {percentage}%
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={cn(
                  "flex items-center text-sm font-bold px-3 py-1 rounded-full w-fit",
                  percentage < 50
                    ? "bg-green-100 text-green-700"
                    : percentage < 80
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-700"
                )}
              >
                {statusIcon}
                {statusLabel}
              </span>
              {subtitle && (
                <span className="text-xs text-[#00B4D8] dark:text-[#90e0ef] ml-2">{subtitle}</span>
              )}
            </div>
          </div>
        </div>
        <Progress value={percentage} className="h-2 bg-[#CAF0F8] dark:bg-[#212529] shadow-inner" />
      </CardContent>
    </Card>
  );
}
