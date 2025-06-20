
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { date: '2024-04-16', active: 2395, total: 3581 },
  { date: '2024-04-15', active: 2350, total: 3550 },
  { date: '2024-04-14', active: 2300, total: 3500 },
  { date: '2024-04-13', active: 2275, total: 3450 },
  { date: '2024-04-12', active: 2200, total: 3400 },
  { date: '2024-04-11', active: 2150, total: 3350 },
  { date: '2024-04-10', active: 2100, total: 3300 },
];

export function UserActivityChart() {
  return (
    <Card className="h-[400px]">
      <CardHeader>
        <CardTitle>User Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="active" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              name="Active Users"
            />
            <Line 
              type="monotone" 
              dataKey="total" 
              stroke="hsl(var(--muted-foreground))" 
              strokeWidth={2}
              name="Total Users"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
