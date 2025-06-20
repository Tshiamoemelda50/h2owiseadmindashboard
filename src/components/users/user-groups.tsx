
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const groups = [
  { name: 'Administrators', count: 5, percentage: 15 },
  { name: 'Managers', count: 12, percentage: 35 },
  { name: 'Users', count: 45, percentage: 50 },
];

export function UserGroups() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Groups</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {groups.map((group) => (
          <div key={group.name} className="space-y-2">
            <div className="flex justify-between">
              <span className="font-medium">{group.name}</span>
              <span className="text-muted-foreground">{group.count} users</span>
            </div>
            <Progress value={group.percentage} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
