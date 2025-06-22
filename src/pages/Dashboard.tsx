import Layout from "@/components/Layout";
import { ThemeToggle } from "@/components/theme-toggle";
import { StatCard } from "@/components/dashboard/stat-card";
import { WaterGauge } from "@/components/dashboard/water-gauge";
import { AreaUsage } from "@/components/dashboard/area-usage";
import { UsageChart } from "@/components/dashboard/usage-chart";
import { NotificationCard } from "@/components/dashboard/notification-card";
import { MapOverview } from "@/components/dashboard/map-overview";
import { ActionCard } from "@/components/dashboard/action-card";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import GeoUsageHeatmap from "@/components/dashboard/geo-usage-heatmap";
import LeakAlertTrends from "@/components/dashboard/leak-alert-trends";
import { FaultStatusBreakdown } from "@/components/dashboard/fault-status-breakdown";
import { OverallPaymentStatus } from "@/components/dashboard/overall-payment-status";
import { BillingCycleStatus } from "@/components/dashboard/billing-cycle-status";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // Mock data for the usage chart
  const chartData = [
    { time: "00:00", value: 0.22 },
    { time: "01:00", value: 0.23 },
    { time: "02:00", value: 0.22 },
    { time: "03:00", value: 0.10 },
    { time: "04:00", value: 0.23 },
    { time: "05:00", value: 0.35 },
  ];

  // Mock data for area usage
  const areaData = [
    { name: "KaMagugu", usage: "506200L" },
    { name: "West Acres", usage: "90500L" },
    { name: "Stonehenge", usage: "204000L" },
    { name: "Whiteriver", usage: "750000L", isHighUsage: true },
  ];

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Users Stats */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <StatCard
            title="Users"
            value="3581       2395"
          />
          <AreaUsage
            title="Water usage per Area:"
            areas={areaData}
            statusLabel="Water usage status"
            statusValue="Abnormal water usage"
          />
          {/* Geographical Usage Heatmap */}
          <GeoUsageHeatmap />
        </div>
        {/* Water Usage */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <WaterGauge
            title="Water Usage"
            value="1,345,600L"
            percentage={75}
            subtitle="Last status"
          />
          {/* Usage Chart */}
          <UsageChart
            title="Usage Overview"
            data={chartData}
          />
          {/* Leak Alert Trends */}
          <LeakAlertTrends />
        </div>
        {/* Status Cards Grouped Compactly */}
        <div className="lg:col-span-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <FaultStatusBreakdown />
          </div>
          <div className="flex-1">
            <OverallPaymentStatus />
          </div>
          <div className="flex-1">
            <BillingCycleStatus />
          </div>
        </div>
      </div>
    </Layout>
  );
}
