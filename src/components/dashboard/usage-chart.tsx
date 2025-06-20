import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BarChart, Bar } from "recharts";
import { BarChart as BarChartIcon, LineChart as LineChartIcon } from "lucide-react";
import { Droplet } from "lucide-react";

const mockData = {
  daily: [
    { time: "00:00", value: 220 },
    { time: "04:00", value: 180 },
    { time: "08:00", value: 350 },
    { time: "12:00", value: 500 },
    { time: "16:00", value: 420 },
    { time: "20:00", value: 300 },
    { time: "24:00", value: 250 },
  ],
  weekly: [
    { time: "Mon", value: 2100 },
    { time: "Tue", value: 1800 },
    { time: "Wed", value: 2500 },
    { time: "Thu", value: 2300 },
    { time: "Fri", value: 2700 },
    { time: "Sat", value: 3200 },
    { time: "Sun", value: 2000 },
  ],
  monthly: [
    { time: "Week 1", value: 9000 },
    { time: "Week 2", value: 11000 },
    { time: "Week 3", value: 10500 },
    { time: "Week 4", value: 12000 },
  ],
};

interface UsageChartProps {
  title: string;
  data: {
    time: string;
    value: number;
  }[];
  className?: string;
}

export function UsageChart({ title, data, className }: UsageChartProps) {
  const [range, setRange] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const chartData = mockData[range];

  return (
    <Card className={cn("glass-card p-4", className)}>
      <CardHeader className="pb-1 flex flex-row items-center gap-2 min-h-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 dark:bg-[#0077B6]/30 shadow-md">
          <Droplet className="w-5 h-5 text-[#0077B6] dark:text-[#CAF0F8]" />
        </div>
        <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
          {title}
        </CardTitle>
        <div className="ml-auto flex gap-2">
          <button
            className={`px-2 py-1 rounded text-xs font-medium ${range === 'daily' ? 'bg-[#00B4D8] text-white' : 'bg-[#CAF0F8] text-[#0077B6]'}`}
            onClick={() => setRange('daily')}
          >
            Daily
          </button>
          <button
            className={`px-2 py-1 rounded text-xs font-medium ${range === 'weekly' ? 'bg-[#00B4D8] text-white' : 'bg-[#CAF0F8] text-[#0077B6]'}`}
            onClick={() => setRange('weekly')}
          >
            Weekly
          </button>
          <button
            className={`px-2 py-1 rounded text-xs font-medium ${range === 'monthly' ? 'bg-[#00B4D8] text-white' : 'bg-[#CAF0F8] text-[#0077B6]'}`}
            onClick={() => setRange('monthly')}
          >
            Monthly
          </button>
          <div className="flex gap-1 bg-[#CAF0F8] p-1 rounded-lg">
            <button
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 flex items-center gap-1.5
                ${chartType === 'line' 
                  ? 'bg-[#00B4D8] text-white shadow-md' 
                  : 'bg-transparent text-[#0077B6] hover:bg-[#00B4D8]/10'}`}
              onClick={() => setChartType('line')}
            >
              <LineChartIcon className="w-4 h-4" />
              Line
            </button>
            <button
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 flex items-center gap-1.5
                ${chartType === 'bar' 
                  ? 'bg-[#00B4D8] text-white shadow-md' 
                  : 'bg-transparent text-[#0077B6] hover:bg-[#00B4D8]/10'}`}
              onClick={() => setChartType('bar')}
            >
              <BarChartIcon className="w-4 h-4" />
              Bar
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[220px] md:h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'line' ? (
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="6 6" vertical={false} opacity={0.15} />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 13, fill: '#0077B6', fontWeight: 600 }}
                  label={{ value: range === 'daily' ? 'Time' : 'Day', position: 'insideBottom', offset: -5, fill: '#0077B6', fontSize: 13, fontWeight: 700 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 13, fill: '#0077B6', fontWeight: 600 }}
                  label={{ value: 'Litres', angle: -90, position: 'insideLeft', fill: '#0077B6', fontSize: 13, fontWeight: 700 }}
                />
                <Tooltip
                  contentStyle={{ background: '#F8F9FA', color: '#0077B6', borderRadius: 10, border: '1.5px solid #00B4D8', fontWeight: 600 }}
                  itemStyle={{ color: '#0077B6', fontWeight: 600 }}
                  labelStyle={{ color: '#00B4D8', fontWeight: 700 }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#00B4D8"
                  strokeWidth={4}
                  dot={{ r: 5, fill: '#CAF0F8', stroke: '#00B4D8', strokeWidth: 2 }}
                  activeDot={{ r: 8, fill: '#00B4D8', stroke: '#CAF0F8', strokeWidth: 3 }}
                />
              </LineChart>
            ) : (
              <BarChart data={chartData} barCategoryGap={20} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="6 6" vertical={false} opacity={0.15} />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 13, fill: '#0077B6', fontWeight: 600 }}
                  label={{ value: range === 'daily' ? 'Time' : 'Day', position: 'insideBottom', offset: -5, fill: '#0077B6', fontSize: 13, fontWeight: 700 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 13, fill: '#0077B6', fontWeight: 600 }}
                  label={{ value: 'Litres', angle: -90, position: 'insideLeft', fill: '#0077B6', fontSize: 13, fontWeight: 700 }}
                />
                <Tooltip
                  contentStyle={{ background: '#F8F9FA', color: '#0077B6', borderRadius: 10, border: '1.5px solid #00B4D8', fontWeight: 600 }}
                  itemStyle={{ color: '#0077B6', fontWeight: 600 }}
                  labelStyle={{ color: '#00B4D8', fontWeight: 700 }}
                />
                <Bar dataKey="value" fill="#00B4D8" radius={[8, 8, 0, 0]} barSize={32} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
