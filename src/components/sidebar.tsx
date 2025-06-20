
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { LayoutDashboard, FileText, Users, Bell, Calendar, DollarSign, Settings, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: FileText, label: "Bills", href: "/bills" },
    { icon: Users, label: "Users", href: "/users" },
    { icon: Bell, label: "Notifications", href: "/notifications" },
    { icon: Calendar, label: "Schedules", href: "/schedules" },
    { icon: DollarSign, label: "Payouts", href: "/payouts" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <div className={cn("flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-border", className)}>
      <div className="flex items-center gap-2 px-4 py-6">
        <Logo className="text-sidebar-foreground" />
      </div>
      
      <div className="flex-1 px-4 py-4">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "hover:bg-sidebar-accent/80 hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto px-4 py-6 border-t border-sidebar-border">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex items-center gap-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            asChild
          >
            <NavLink to="/login">
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </NavLink>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
