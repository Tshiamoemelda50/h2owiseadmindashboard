import React from "react";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { useTheme } from "@/components/theme-provider";
import Layout from "@/components/Layout";

const Notifications = () => {
  const { theme } = useTheme();

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Notifications Table */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <Card className="shadow-lg">
            <h2 className="text-xl font-semibold mb-4 px-6 pt-6">Recent Notifications</h2>
            <Table className="px-6 pb-6">
              <thead>
                <tr className="text-left text-sm font-medium text-muted-foreground">
                  <th className="py-2">Title</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="py-2">System Update</td>
                  <td className="py-2">June 20, 2025</td>
                  <td className="py-2 text-success">Completed</td>
                </tr>
                <tr className="border-t">
                  <td className="py-2">Maintenance Alert</td>
                  <td className="py-2">June 18, 2025</td>
                  <td className="py-2 text-warning">Pending</td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </div>
        {/* Reports Section */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Card className="shadow-lg">
            <h2 className="text-xl font-semibold mb-4 px-6 pt-6">Reports</h2>
            <p className="text-sm px-6 pb-6 text-muted-foreground">No reports available at the moment.</p>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Notifications;
