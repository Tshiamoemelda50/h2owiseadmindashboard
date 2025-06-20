import Layout from "@/components/Layout";
import { UserStats } from "@/components/users/user-stats";
import { UserActivityChart } from "@/components/users/user-activity-chart";
import { UserTable } from "@/components/users/user-table";
import { UserGroups } from "@/components/users/user-groups";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

export default function Users() {
  return (
    <Layout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold">User Management</h1>
          <Button size="sm" className="flex items-center gap-1">
            <UserPlus size={16} />
            <span>Add User</span>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <UserStats />
            <UserActivityChart />
            <UserTable />
          </div>
          <div className="lg:col-span-4">
            <UserGroups />
          </div>
        </div>
      </div>
    </Layout>
  );
}
