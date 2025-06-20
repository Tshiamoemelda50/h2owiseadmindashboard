
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";

export function BillingSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Billing Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-full">
              <DollarSign className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Current Bill</p>
              <p className="text-2xl font-bold">R189.99</p>
            </div>
          </div>
          <div className="flex items-center text-success">
            <ArrowUpRight className="h-4 w-4" />
            <span className="text-sm">+2.5%</span>
          </div>
        </div>

        <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-muted rounded-full">
              <DollarSign className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">Previous Bill</p>
              <p className="text-2xl font-bold">R175.50</p>
            </div>
          </div>
          <div className="flex items-center text-destructive">
            <ArrowDownRight className="h-4 w-4" />
            <span className="text-sm">-1.2%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
