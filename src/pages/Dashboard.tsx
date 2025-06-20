import { Sidebar } from "@/components/sidebar";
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

export default function Dashboard() {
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
    <div
      className="flex h-screen text-[#495057] dark:text-[#F8F9FA] bg-gradient-to-br from-[#CAF0F8] to-[#F8F9FA] dark:from-[#212529] dark:to-[#0077B6] transition-colors duration-300"
    >
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-[#00B4D8]/20 dark:border-[#00B4D8]/40 px-6 py-3 bg-white/60 dark:bg-[#212529]/60 backdrop-blur-md shadow-md rounded-b-2xl mb-2 transition-all duration-300 min-h-[64px]">
          <div className="flex items-center gap-3">
            <img
              src="/favicon.ico"
              alt="User Avatar"
              className="w-10 h-10 rounded-full shadow-lg border-2 border-[#00B4D8] bg-white/80 dark:bg-[#212529]/80"
            />
            <div>
              <h1 className="text-lg font-extrabold text-[#0077B6] dark:text-[#CAF0F8]">Hi, Unathi 👋</h1>
              <p className="text-xs text-[#00B4D8] dark:text-[#90e0ef] font-medium">Welcome to your H2OWise dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-4 w-4 text-[#00B4D8] dark:text-[#90e0ef]" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-56 pl-8 rounded-full bg-white/70 dark:bg-[#212529]/70 border border-[#00B4D8]/30 dark:border-[#00B4D8]/40 focus:border-[#00B4D8] text-[#212529] dark:text-[#F8F9FA] shadow-sm transition-colors duration-300"
              />
            </div>
            <ThemeToggle />
          </div>
        </header>
        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
            {/* Users Stats */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="glass-card">
                <StatCard
                  title="Total No of Users: No of Active Users:"
                  value="3581       2395"
                />
              </div>
              <div className="glass-card">
                <AreaUsage
                  title="Water usage per Area:"
                  areas={areaData}
                  statusLabel="Water usage status"
                  statusValue="Abnormal water usage"
                  className="p-4"
                />
              </div>
              {/* Geographical Usage Heatmap */}
              <div className="glass-card">
                <GeoUsageHeatmap />
              </div>
            </div>
            {/* Water Usage */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="glass-card h-full">
                <WaterGauge
                  title="Water Usage"
                  value="1,345,600L"
                  percentage={75}
                  subtitle="Last status"
                  className="h-full"
                />
              </div>
              {/* Usage Chart */}
              <div className="glass-card h-full">
                <UsageChart
                  title="Usage Overview"
                  data={chartData}
                />
              </div>
            </div>
            {/* Users Management */}
            <div className="lg:col-span-3">
              <div className="glass-card h-full">
                <ActionCard
                  title="Users:"
                  buttons={[
                    { label: "Add", onClick: () => alert("Add users") },
                    { label: "Remove", onClick: () => alert("Remove users") },
                    { label: "Manage", onClick: () => alert("Manage users") }
                  ]}
                />
              </div>
            </div>
            {/* Meter Management */}
            <div className="lg:col-span-3">
              <div className="glass-card h-full">
                <ActionCard
                  title="Meter ID:"
                  buttons={[
                    { label: "Add", onClick: () => alert("Add meter") },
                    { label: "Manage", onClick: () => alert("Manage meter") }
                  ]}
                />
              </div>
            </div>
            {/* Notification */}
            <div className="lg:col-span-6">
              <div className="glass-card h-full">
                <NotificationCard
                  title="Notification"
                  message="View each household's water consumption"
                  buttonText="View"
                  onClick={() => alert("View notifications")}
                  className="h-full"
                />
              </div>
            </div>
            {/* Map */}
            <div className="lg:col-span-6">
              <div className="glass-card h-full">
                <MapOverview
                  title="Map Overview"
                  imageSrc="/lovable-uploads/25ad2387-db9c-49b5-8d08-c7d0a1176d86.png"
                  className="h-full"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
