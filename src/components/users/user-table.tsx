import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreVertical, Mail, User } from "lucide-react";

const users = [
  { 
    id: 1, 
    name: "Unathi Mtolo", 
    email: "unathi@example.com", 
    role: "Admin", 
    status: "Active", 
    lastLogin: "Today at 10:30 AM",
    avatar: "U"
  },
  { 
    id: 2, 
    name: "John Smith", 
    email: "john@example.com", 
    role: "User", 
    status: "Active", 
    lastLogin: "Yesterday at 3:45 PM",
    avatar: "J"
  },
  { 
    id: 3, 
    name: "Sarah Johnson", 
    email: "sarah@example.com", 
    role: "Manager", 
    status: "Active", 
    lastLogin: "Apr 20, 2023 at 9:15 AM",
    avatar: "S"
  },
  { 
    id: 4, 
    name: "Michael Brown", 
    email: "michael@example.com", 
    role: "User", 
    status: "Inactive", 
    lastLogin: "Mar 15, 2023 at 11:20 AM",
    avatar: "M"
  },
  { 
    id: 5, 
    name: "Emily Wilson", 
    email: "emily@example.com", 
    role: "User", 
    status: "Active", 
    lastLogin: "Today at 8:05 AM",
    avatar: "E"
  },
];

export function UserTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>All Users</CardTitle>
        <div className="space-x-2">
          <Button variant="outline" size="sm">
            <Mail className="h-4 w-4 mr-2" />
            Email Selected
          </Button>
          <Button variant="outline" size="sm">
            <User className="h-4 w-4 mr-2" />
            Bulk Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Role</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Last Login</th>
                <th className="text-right py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        {user.avatar}
                      </div>
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.role === 'Admin' 
                        ? 'bg-primary/20 text-primary'
                        : user.role === 'Manager'
                          ? 'bg-warning/20 text-warning'
                          : 'bg-secondary text-secondary-foreground'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 ${
                      user.status === 'Active' ? 'text-success' : 'text-muted-foreground'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        user.status === 'Active' ? 'bg-success' : 'bg-muted-foreground'
                      }`}></span>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{user.lastLogin}</td>
                  <td className="py-3 px-4 text-right">
                    <Button size="icon" variant="ghost">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
