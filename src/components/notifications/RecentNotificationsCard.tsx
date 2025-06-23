import React from "react";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";

const RecentNotificationsCard = () => {
  return (
    <Card className="shadow-md border border-border">
      <div className="flex flex-row items-center justify-between px-6 pt-6">
        <div>
          <h2 className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
            Recent Notifications
          </h2>
          <p className="text-muted-foreground text-sm">
            Overview of recent system notifications
          </p>
        </div>
      </div>
      <div className="px-6 pb-6">
        <Table>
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
      </div>
    </Card>
  );
};

export default RecentNotificationsCard;
