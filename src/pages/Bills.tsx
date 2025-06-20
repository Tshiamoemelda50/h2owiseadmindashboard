
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BillingOverview } from "@/components/billing/billing-overview";
import { PaymentHistory } from "@/components/billing/payment-history";
import { BillingSummary } from "@/components/billing/billing-summary";
import { InvoiceList } from "@/components/billing/invoice-list";

export default function Bills() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold">Billing Management</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search invoices..."
                className="w-64 pl-8 rounded-full bg-background"
              />
            </div>
            <ThemeToggle />
          </div>
        </header>
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <BillingOverview />
            </div>
            <div className="lg:col-span-4">
              <BillingSummary />
            </div>
            <div className="lg:col-span-12">
              <PaymentHistory />
            </div>
            <div className="lg:col-span-12">
              <InvoiceList />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
