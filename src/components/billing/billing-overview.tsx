
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', amount: 120 },
  { month: 'Feb', amount: 150 },
  { month: 'Mar', amount: 180 },
  { month: 'Apr', amount: 140 },
  { month: 'May', amount: 160 },
  { month: 'Jun', amount: 190 },
];

export function BillingOverview() {
  return (
    <Card className="h-[400px]">
      <CardHeader>
        <CardTitle>Monthly Water Usage Cost</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="hsl(var(--primary))" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
