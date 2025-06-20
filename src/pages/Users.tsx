import Layout from "@/components/Layout";
import { UserStats } from "@/components/users/user-stats";
import { UserActivityChart } from "@/components/users/user-activity-chart";
import { UserTable } from "@/components/users/user-table";
import { UserGroups } from "@/components/users/user-groups";

export default function Users() {
  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
        {/* User Stats & Activity */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <UserStats />
          <UserActivityChart />
          <UserTable />
        </div>
        {/* User Groups */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <UserGroups />
        </div>
      </div>
    </Layout>
  );
}
