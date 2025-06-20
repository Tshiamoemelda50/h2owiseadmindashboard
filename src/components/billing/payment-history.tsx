
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const payments = [
  { id: 1, date: '2024-04-15', amount: '189.99', status: 'Paid', method: 'Credit Card' },
  { id: 2, date: '2024-03-15', amount: '175.50', status: 'Paid', method: 'Bank Transfer' },
  { id: 3, date: '2024-02-15', amount: '162.75', status: 'Paid', method: 'Credit Card' },
];

export function PaymentHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Amount</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Payment Method</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">{payment.date}</td>
                  <td className="py-3 px-4">R{payment.amount}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-success/20 text-success">
                      {payment.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">{payment.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
