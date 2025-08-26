import React, { useMemo, useState } from "react";
import Layout from "@/components/Layout";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "billing" | "viewer";
  avatarUrl?: string;
};

type ApiBill = {
  id: string;
  invoiceId?: string;
  user: ApiUser;
  amount: number;
  dueDate: string; // ISO
  paid: boolean;
  paidDate?: string | null;
  consumptionUnits?: number; // for usage (kept as data only)
  tariffApplied?: number; // kept as data only; not shown/used in UI
  penalty?: number; // optional on raw bills; computed on enriched
};

type PaymentRecord = {
  id: string;
  billId: string;
  amount: number;
  date: string;
  method: string;
};

type Dispute = {
  id: string;
  billId: string;
  user: ApiUser;
  issue: string;
  status: "open" | "resolved" | "rejected";
  notes?: string;
};

// UI unions (no `any`)
type FilterStatus = "all" | "paid" | "unpaid";
type TabKey = "bills" | "payments" | "reports" | "notifications" | "disputes" | "users";

type EnrichedBill = ApiBill & {
  monthsOverdue: number;
  penalty: number;
  totalDue: number;
};

const PENALTY_RATE_PER_MONTH = 0.05;
const CURRENCY_SYMBOL = "R";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

// Helpers
function currency(amount: number) {
  return `${CURRENCY_SYMBOL}${amount.toFixed(2)}`;
}

function monthsBetween(startIso: string, endIso: string) {
  const start = new Date(startIso);
  const end = new Date(endIso);
  let months = (end.getFullYear() - start.getFullYear()) * 12;
  months += end.getMonth() - start.getMonth();
  if (end.getDate() < start.getDate()) months -= 1;
  return Math.max(0, months);
}

function computePenalty(baseAmount: number, monthsOverdue: number) {
  if (monthsOverdue <= 0) return 0;
  const compounded =
    baseAmount * (Math.pow(1 + PENALTY_RATE_PER_MONTH, monthsOverdue) - 1);
  return parseFloat(compounded.toFixed(2));
}

// === Sample Data ===
const sampleUsers: ApiUser[] = [
  { id: "u1", name: "Alice Johnson", email: "alice@example.com", role: "admin" },
  { id: "u2", name: "Bob Smith", email: "bob@example.com", role: "billing" },
  { id: "u3", name: "Carol Danvers", email: "carol@example.com", role: "viewer" },
  { id: "u4", name: "David Lee", email: "david@example.com", role: "billing" },
];

const sampleBills: ApiBill[] = [
  {
    id: "b1",
    invoiceId: "INV-001",
    user: sampleUsers[0],
    amount: 1200,
    dueDate: "2025-06-01T00:00:00Z",
    paid: true,
    paidDate: "2025-06-05T00:00:00Z",
    consumptionUnits: 100,
    tariffApplied: 10,
  },
  {
    id: "b2",
    invoiceId: "INV-002",
    user: sampleUsers[1],
    amount: 800,
    dueDate: "2025-07-01T00:00:00Z",
    paid: false,
    consumptionUnits: 80,
    tariffApplied: 10,
  },
  {
    id: "b3",
    invoiceId: "INV-003",
    user: sampleUsers[2],
    amount: 1500,
    dueDate: "2025-05-15T00:00:00Z",
    paid: false,
    consumptionUnits: 150,
    tariffApplied: 10,
  },
  {
    id: "b4",
    invoiceId: "INV-004",
    user: sampleUsers[3],
    amount: 500,
    dueDate: "2025-08-01T00:00:00Z",
    paid: true,
    paidDate: "2025-07-28T00:00:00Z",
    consumptionUnits: 50,
    tariffApplied: 10,
  },
];

const samplePayments: PaymentRecord[] = [
  { id: "p1", billId: "b1", amount: 1200, date: "2025-06-05", method: "Card" },
  { id: "p2", billId: "b4", amount: 500, date: "2025-07-28", method: "Cash" },
];

const sampleDisputes: Dispute[] = [
  {
    id: "d1",
    billId: "b3",
    user: sampleUsers[2],
    issue: "Bill amount seems too high",
    status: "open",
    notes: "Waiting for admin review",
  },
];

// === Main Component ===
export default function BillsPage(): JSX.Element {
  // State
  const [bills, setBills] = useState<ApiBill[]>(sampleBills);
  const [payments, setPayments] = useState<PaymentRecord[]>(samplePayments);
  const [disputes, setDisputes] = useState<Dispute[]>(sampleDisputes);
  const [users] = useState<ApiUser[]>(sampleUsers);

  // UI state
  const [query, setQuery] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [activeTab, setActiveTab] = useState<TabKey>("bills");

  // Derived: enriched bills with penalty and totalDue
  const enrichedBills: EnrichedBill[] = useMemo(() => {
    const nowIso = new Date().toISOString();
    return bills.map((b) => {
      const monthsOverdue = b.paid
        ? Math.max(0, monthsBetween(b.dueDate, b.paidDate ?? nowIso))
        : Math.max(0, monthsBetween(b.dueDate, nowIso));
      const penalty = b.paid ? 0 : computePenalty(b.amount, monthsOverdue);
      const totalDue = parseFloat((b.amount + penalty).toFixed(2));
      return { ...b, monthsOverdue, penalty, totalDue };
    });
  }, [bills]);

  // Filtered bills based on search and status filter
  const displayedBills: EnrichedBill[] = useMemo(() => {
    return enrichedBills.filter((b) => {
      if (filterStatus === "paid" && !b.paid) return false;
      if (filterStatus === "unpaid" && b.paid) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        b.user.name.toLowerCase().includes(q) ||
        b.user.email.toLowerCase().includes(q) ||
        (b.invoiceId && b.invoiceId.toLowerCase().includes(q)) ||
        b.id.toLowerCase().includes(q)
      );
    });
  }, [enrichedBills, query, filterStatus]);

  // Totals for reports
  const totals = useMemo(() => {
    const outstanding = enrichedBills
      .filter((b) => !b.paid)
      .reduce((sum, b) => sum + b.totalDue, 0);
    const collected = enrichedBills
      .filter((b) => b.paid)
      .reduce((sum, b) => sum + b.amount, 0);
    return {
      outstanding: parseFloat(outstanding.toFixed(2)),
      collected: parseFloat(collected.toFixed(2)),
      totalBills: enrichedBills.length,
    };
  }, [enrichedBills]);

  // === Action Handlers ===
  function markAsPaid(billId: string) {
    if (!confirm("Mark this bill as paid?")) return;
    setBills((prev) =>
      prev.map((b) =>
        b.id === billId ? { ...b, paid: true, paidDate: new Date().toISOString() } : b
      )
    );
    alert("Payment recorded (simulated)");
  }

  function deleteBill(billId: string) {
    if (!confirm("Are you sure you want to delete this bill?")) return;
    setBills((prev) => prev.filter((b) => b.id !== billId));
    alert("Bill deleted (simulated)");
  }

  function createManualBill() {
    const user = users[Math.floor(Math.random() * users.length)];
    const newBill: ApiBill = {
      id: `b${Math.floor(Math.random() * 10000)}`,
      invoiceId: `INV-${Math.floor(Math.random() * 10000)}`,
      user,
      amount: 1000,
      dueDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
      paid: false,
      consumptionUnits: 100,
      tariffApplied: 10,
    };
    setBills((prev) => [...prev, newBill]);
    alert("Manual bill created (simulated)");
  }

  // === Tabs ===

  function BillsTab() {
    const onFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
      setFilterStatus(e.target.value as FilterStatus);

    return (
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <input
            type="text"
            placeholder="Search by user, invoice..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-2 rounded border flex-grow min-w-[200px]"
          />
          <select
            value={filterStatus}
            onChange={onFilterChange}
            className="px-3 py-2 rounded border"
          >
            <option value="all">All Bills</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </select>
          <button
            onClick={() => alert("No backend: refresh disabled")}
            className="px-3 py-2 rounded bg-slate-100 hover:bg-slate-200"
          >
            Refresh
          </button>
          <button
            onClick={() => alert("Export to PDF/Excel simulated")}
            className="px-3 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Print/Download
          </button>
          <button
            onClick={createManualBill}
            className="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Create Manual Bill
          </button>
        </div>

        <div className="overflow-x-auto bg-white rounded shadow p-4">
          {displayedBills.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No bills found</div>
          ) : (
            <table className="min-w-full table-auto">
              <thead>
                <tr className="text-left text-sm text-gray-600 border-b">
                  <th className="py-3 pl-4">User</th>
                  <th className="py-3">Invoice</th>
                  <th className="py-3">Due Date</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Penalty</th>
                  <th className="py-3">Months Overdue</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedBills.map((b) => (
                  <tr key={b.id} className="odd:bg-gray-50">
                    <td className="py-4 pl-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-sm text-gray-600">
                          {b.user.avatarUrl ? (
                            <img
                              src={b.user.avatarUrl}
                              alt={b.user.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            b.user.name[0]
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{b.user.name}</div>
                          <div className="text-xs text-gray-500">{b.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">{b.invoiceId ?? b.id}</td>
                    <td className="py-4">
                      {new Date(b.dueDate).toLocaleDateString()}
                    </td>
                    <td className="py-4">{currency(b.amount)}</td>
                    <td className="py-4">{b.paid ? "—" : currency(b.penalty)}</td>
                    <td className="py-4">{b.monthsOverdue}</td>
                    <td className="py-4">
                      {b.paid ? (
                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm">
                          Paid
                        </span>
                      ) : b.monthsOverdue > 0 ? (
                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm">
                          Overdue
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-sm">
                          Unpaid
                        </span>
                      )}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        {!b.paid && (
                          <button
                            onClick={() => markAsPaid(b.id)}
                            className="px-3 py-1 rounded shadow-sm text-sm bg-blue-50 hover:bg-blue-100"
                          >
                            Mark Paid
                          </button>
                        )}
                        <button
                          onClick={() =>
                            alert(
                              `User: ${b.user.name}\nEmail: ${b.user.email}\nBase: ${currency(
                                b.amount
                              )}\nPenalty: ${currency(
                                b.penalty
                              )}\nTotal: ${currency(b.totalDue)}`
                            )
                          }
                          className="px-2 py-1 rounded border text-sm"
                        >
                          View
                        </button>
                        <button
                          onClick={() => deleteBill(b.id)}
                          className="px-2 py-1 rounded border text-sm text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    );
  }

  function PaymentsTab() {
    const [paymentBillId, setPaymentBillId] = useState<string>("");
    const [paymentAmount, setPaymentAmount] = useState<number>(0);
    const [paymentMethod, setPaymentMethod] = useState<string>("Cash");

    function recordPayment() {
      if (!paymentBillId || paymentAmount <= 0) {
        alert("Please select a bill and enter a valid amount");
        return;
      }
      const baseBill = bills.find((b) => b.id === paymentBillId);
      const ebill = enrichedBills.find((b) => b.id === paymentBillId);
      if (!baseBill || !ebill) {
        alert("Bill not found");
        return;
      }

      const newPayment: PaymentRecord = {
        id: `p${Math.floor(Math.random() * 10000)}`,
        billId: paymentBillId,
        amount: paymentAmount,
        date: new Date().toISOString(),
        method: paymentMethod,
      };
      setPayments((prev) => [...prev, newPayment]);

      // Mark as paid if amount covers total due
      if (!baseBill.paid && paymentAmount >= ebill.totalDue) {
        setBills((prev) =>
          prev.map((b) =>
            b.id === paymentBillId
              ? { ...b, paid: true, paidDate: new Date().toISOString() }
              : b
          )
        );
      }

      alert("Payment recorded (simulated)");
      setPaymentBillId("");
      setPaymentAmount(0);
      setPaymentMethod("Cash");
    }

    return (
      <section className="space-y-6">
        <div className="bg-white rounded shadow p-6">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2">Record Payment</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <select
              value={paymentBillId}
              onChange={(e) => setPaymentBillId(e.target.value)}
              className="px-3 py-2 border rounded flex-grow min-w-[200px]"
            >
              <option value="">Select Bill</option>
              {enrichedBills
                .filter((b) => !b.paid)
                .map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.invoiceId ?? b.id} - {b.user.name} - {currency(b.totalDue)}
                  </option>
                ))}
            </select>
            <input
              type="number"
              placeholder="Amount"
              value={paymentAmount > 0 ? paymentAmount : ""}
              onChange={(e) => setPaymentAmount(Number(e.target.value))}
              className="px-3 py-2 border rounded w-28"
              min={0}
            />
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="px-3 py-2 border rounded"
            >
              <option>Cash</option>
              <option>Check</option>
              <option>Card</option>
              <option>Mobile Payment</option>
            </select>
            <button
              onClick={recordPayment}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Record Payment
            </button>
          </div>
        </div>

        <div className="bg-white rounded shadow p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2">Payment History</h2>
          {payments.length === 0 ? (
            <p className="text-gray-500 text-center py-6">No payment records found.</p>
          ) : (
            <table className="min-w-full table-auto">
              <thead>
                <tr className="text-left text-sm text-gray-600 border-b">
                  <th className="py-3 pl-4">Bill</th>
                  <th className="py-3">User</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Date</th>
                  <th className="py-3">Method</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => {
                  const bill = bills.find((b) => b.id === p.billId);
                  return (
                    <tr key={p.id} className="odd:bg-gray-50">
                      <td className="py-4 pl-4">{bill?.invoiceId ?? p.billId}</td>
                      <td className="py-4">{bill?.user.name ?? "Unknown"}</td>
                      <td className="py-4">{currency(p.amount)}</td>
                      <td className="py-4">
                        {new Date(p.date).toLocaleDateString()}
                      </td>
                      <td className="py-4">{p.method}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </section>
    );
  }

  function ReportsTab() {
    // Revenue report data
    const revenueData = [
      { name: "Collected", value: totals.collected },
      { name: "Outstanding", value: totals.outstanding },
    ];

    // Unpaid overdue bills
    const unpaidBills = enrichedBills.filter((b) => !b.paid && b.monthsOverdue > 0);

    return (
      <>
        <section className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded shadow p-6">
            <h2 className="text-lg font-semibold mb-4 border-b pb-2">Revenue Report</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  dataKey="value"
                  data={revenueData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {revenueData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded shadow p-6 overflow-y-auto max-h-[300px]">
            <h2 className="text-lg font-semibold mb-4 border-b pb-2">Overdue Bills</h2>
            {unpaidBills.length === 0 ? (
              <p className="text-gray-500">No overdue bills.</p>
            ) : (
              <ul className="list-disc list-inside space-y-2 text-sm">
                {unpaidBills.map((b) => (
                  <li key={b.id}>
                    {b.invoiceId ?? b.id} - {b.user.name} - Due{" "}
                    {new Date(b.dueDate).toLocaleDateString()} -{" "}
                    {currency(b.totalDue)} overdue by {b.monthsOverdue} month(s)
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Tax Report only (no tariff) */}
        <section className="bg-white rounded shadow p-6">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2">Tax Report</h2>
          <p className="text-gray-600">
            Tax increased with 1%:{" "}
            {currency(totals.collected)} | Outstanding: {currency(totals.outstanding)}.
          </p>
        </section>
      </>
    );
  }

  function NotificationsTab() {
    const notifications = [
      { id: "n1", type: "Due Date Reminder", user: sampleUsers[0], date: "2025-07-20" },
      { id: "n2", type: "Overdue Payment", user: sampleUsers[1], date: "2025-07-25" },
      { id: "n3", type: "Bill Dispatched", user: sampleUsers[2], date: "2025-07-15" },
    ];

    return (
      <section className="bg-white rounded shadow p-6 max-w-lg">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">
          Notifications & Alerts
        </h2>
        <ul className="divide-y divide-gray-200">
          {notifications.map((n) => (
            <li key={n.id} className="py-3">
              <p>
                <strong>{n.type}</strong> for <em>{n.user.name}</em> on{" "}
                {new Date(n.date).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  function DisputesTab() {
    const [newIssue, setNewIssue] = useState<string>("");
    const [selectedBillId, setSelectedBillId] = useState<string>("");

    function raiseDispute() {
      if (!selectedBillId || !newIssue.trim()) {
        alert("Select bill and enter dispute issue");
        return;
      }
      const user = users[0]; // demo: first user
      const newDispute: Dispute = {
        id: `d${Math.floor(Math.random() * 10000)}`,
        billId: selectedBillId,
        user,
        issue: newIssue,
        status: "open",
      };
      setDisputes((prev) => [...prev, newDispute]);
      setSelectedBillId("");
      setNewIssue("");
      alert("Dispute raised (simulated)");
    }

    return (
      <section className="space-y-6">
        <div className="bg-white rounded shadow p-6 max-w-lg">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2">
            Raise Dispute / Refund Request
          </h2>
          <select
            value={selectedBillId}
            onChange={(e) => setSelectedBillId(e.target.value)}
            className="w-full px-3 py-2 mb-3 border rounded"
          >
            <option value="">Select Bill</option>
            {bills.map((b) => (
              <option key={b.id} value={b.id}>
                {b.invoiceId ?? b.id} - {b.user.name}
              </option>
            ))}
          </select>
          <textarea
            placeholder="Describe your issue"
            value={newIssue}
            onChange={(e) => setNewIssue(e.target.value)}
            className="w-full px-3 py-2 mb-3 border rounded"
            rows={4}
          />
          <button
            onClick={raiseDispute}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Submit Dispute
          </button>
        </div>

        <div className="bg-white rounded shadow p-6 max-w-lg">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2">
            Dispute Resolution Logs
          </h2>
          {disputes.length === 0 ? (
            <p className="text-gray-500">No disputes found.</p>
          ) : (
            <ul className="space-y-4">
              {disputes.map((d) => (
                <li key={d.id} className="border p-3 rounded">
                  <p>
                    <strong>Bill:</strong> {d.billId} | <strong>User:</strong>{" "}
                    {d.user.name}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        d.status === "open"
                          ? "bg-yellow-100 text-yellow-800"
                          : d.status === "resolved"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {d.status.toUpperCase()}
                    </span>
                  </p>
                  <p>
                    <strong>Issue:</strong> {d.issue}
                  </p>
                  {d.notes && (
                    <p>
                      <strong>Notes:</strong> {d.notes}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    );
  }

  function UsersTab() {
    return (
      <section className="space-y-6 max-w-lg">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">
          User & Role Management
        </h2>
        <table className="min-w-full table-auto bg-white rounded shadow p-4">
          <thead>
            <tr className="text-left text-sm text-gray-600 border-b">
              <th className="py-3 pl-4">Name</th>
              <th className="py-3">Email</th>
              <th className="py-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="odd:bg-gray-50">
                <td className="py-3 pl-4">{u.name}</td>
                <td className="py-3">{u.email}</td>
                <td className="py-3 capitalize">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <section className="bg-white rounded shadow p-6">
          <h3 className="text-md font-semibold mb-3">Audit Logs</h3>
          <p className="text-gray-600 italic">
            Audit logs feature not implemented in this demo.
          </p>
        </section>
      </section>
    );
  }

  // Main render - uses imported Layout
  const tabs: { key: TabKey; label: string }[] = [
    { key: "bills", label: "Bills" },
    { key: "payments", label: "Payments" },
    { key: "reports", label: "Reports" },
    { key: "notifications", label: "Notifications" },
    { key: "disputes", label: "Disputes" },
    { key: "users", label: "Users" },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Billing & Payments Management</h1>

        {/* Tabs */}
        <nav className="mb-6 flex flex-wrap gap-2">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded ${
                activeTab === key
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <main>
          {activeTab === "bills" && <BillsTab />}
          {activeTab === "payments" && <PaymentsTab />}
          {activeTab === "reports" && <ReportsTab />}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "disputes" && <DisputesTab />}
          {activeTab === "users" && <UsersTab />}
        </main>
      </div>
    </Layout>
  );
}
