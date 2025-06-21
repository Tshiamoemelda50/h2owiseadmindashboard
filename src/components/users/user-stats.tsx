import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, UserCheck, UserMinus, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UserStatsProps {
  onAddUser?: () => void;
}

export function UserStats({ onAddUser }: UserStatsProps) {
  return (
    <Card className="shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
            User Statistics
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Overview of user activity and status
          </CardDescription>
        </div>
        <Button size="sm" className="flex items-center gap-1" onClick={onAddUser}>
          <UserPlus size={16} />
          <span>Add User</span>
        </Button>
      </CardHeader>
      <CardContent className="pt-2 pb-4">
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
