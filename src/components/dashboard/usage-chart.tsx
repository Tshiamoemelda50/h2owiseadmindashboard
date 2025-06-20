import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface UsageChartProps {
  title: string;
  data: {
    time: string;
    value: number;
  }[];
  className?: string;
}

export function UsageChart({ title, data, className }: UsageChartProps) {
  return (
    <Card className={cn("glass-card p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-md font-semibold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#0077B6' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#0077B6' }}
              />
              <Tooltip contentStyle={{ background: '#CAF0F8', color: '#0077B6', borderRadius: 8, border: '1px solid #00B4D8' }} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#00B4D8"
                strokeWidth={3}
                dot={{ r: 4, fill: '#0077B6' }}
                activeDot={{ r: 6, fill: '#00B4D8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
