
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, UserMinus, UserPlus } from "lucide-react";

export function UserStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-primary/10 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-full">
                <Users className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Total Users</p>
                <p className="text-2xl font-bold">3,581</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-success/10 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success rounded-full">
                <UserCheck className="h-4 w-4 text-success-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Active Users</p>
                <p className="text-2xl font-bold">2,395</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-warning/10 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning rounded-full">
                <UserPlus className="h-4 w-4 text-warning-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">New Users</p>
                <p className="text-2xl font-bold">145</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-destructive/10 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive rounded-full">
                <UserMinus className="h-4 w-4 text-destructive-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Inactive Users</p>
                <p className="text-2xl font-bold">86</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
