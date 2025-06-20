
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
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold">Hi, Unathi 👋</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-64 pl-8 rounded-full bg-background"
              />
            </div>
            <ThemeToggle />
          </div>
        </header>
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* Users Stats */}
            <div className="lg:col-span-6">
              <StatCard
                title="Total No of Users: No of Active Users:"
                value="3581       2395"
                className="h-full"
              />
            </div>
            
            {/* Water Usage */}
            <div className="lg:col-span-6">
              <WaterGauge
                title="Water Usage"
                value="1,345,600L"
                percentage={75}
                subtitle="Last status"
                className="h-full"
              />
            </div>
            
            {/* Users Management */}
            <div className="lg:col-span-3">
              <ActionCard
                title="Users:"
                buttons={[
                  { label: "Add", onClick: () => alert("Add users") },
                  { label: "Remove", onClick: () => alert("Remove users") },
                  { label: "Manage", onClick: () => alert("Manage users") }
                ]}
              />
            </div>
            
            {/* Meter Management */}
            <div className="lg:col-span-3">
              <ActionCard
                title="Meter ID:"
                buttons={[
                  { label: "Add", onClick: () => alert("Add meter") },
                  { label: "Manage", onClick: () => alert("Manage meter") }
                ]}
              />
            </div>
            
            {/* Area Usage */}
            <div className="lg:col-span-6">
              <AreaUsage
                title="Water usage per Area:"
                areas={areaData}
                statusLabel="Water usage status"
                statusValue="Abnormal water usage"
              />
            </div>
            
            {/* Usage Chart */}
            <div className="lg:col-span-6">
              <UsageChart
                title="Usage Overview"
                data={chartData}
              />
            </div>
            
            {/* Notification */}
            <div className="lg:col-span-6">
              <NotificationCard
                title="Notification"
                message="View each household's water consumption"
                buttonText="View"
                onClick={() => alert("View notifications")}
                className="h-full"
              />
            </div>
            
            {/* Map */}
            <div className="lg:col-span-6">
              <MapOverview
                title="Map Overview"
                imageSrc="/lovable-uploads/25ad2387-db9c-49b5-8d08-c7d0a1176d86.png"
                className="h-full"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
