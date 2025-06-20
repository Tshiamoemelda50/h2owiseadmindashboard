
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Search, UserPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserStats } from "@/components/users/user-stats";
import { UserActivityChart } from "@/components/users/user-activity-chart";
import { UserTable } from "@/components/users/user-table";
import { UserGroups } from "@/components/users/user-groups";

export default function Users() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold">User Management</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <Button size="sm" className="flex items-center gap-1">
              <UserPlus size={16} />
              <span>Add User</span>
            </Button>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search users..."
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
              <UserStats />
            </div>
            <div className="lg:col-span-4">
              <UserGroups />
            </div>
            <div className="lg:col-span-12">
              <UserActivityChart />
            </div>
            <div className="lg:col-span-12">
              <UserTable />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
