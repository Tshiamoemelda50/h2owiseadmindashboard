import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BillingOverview } from "@/components/billing/billing-overview";
import { PaymentHistory } from "@/components/billing/payment-history";
import { BillingSummary } from "@/components/billing/billing-summary";
import { InvoiceList } from "@/components/billing/invoice-list";

export default function Bills() {
  return (
    <Layout>
      <div className="flex flex-col gap-6">
        <h1 className="text-xl font-bold mb-6">Billing Management</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <BillingOverview />
            <PaymentHistory />
            <BillingSummary />
            <InvoiceList />
          </div>
        </div>
      </div>
    </Layout>
  );
}
