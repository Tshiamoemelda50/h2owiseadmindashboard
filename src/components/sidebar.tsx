import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { LayoutDashboard, FileText, Users, Bell, Calendar, DollarSign, Settings, LogOut, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import React from "react";

interface SidebarProps {
  className?: string;
  collapsed?: boolean;
  onClose?: () => void;
  style?: React.CSSProperties;
  navHoverHandler?: () => void;
}

export function Sidebar({ className, collapsed = false, onClose, style, navHoverHandler }: SidebarProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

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
    <div
      className={cn(
        "flex h-screen flex-col bg-sidebar text-sidebar-foreground border-r border-border transition-all duration-300",
        collapsed ? "w-20 min-w-[5rem]" : "w-64",
        className
      )}
      style={style}
    >
      {/* Mobile close button */}
      {onClose && (
        <button
          className="absolute top-4 right-4 z-50 p-2 rounded-md hover:bg-sidebar-accent/30 lg:hidden"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X className="h-6 w-6" />
        </button>
      )}
      <div className={cn(
        "flex items-center py-6",
        collapsed ? "justify-center px-0" : "justify-start px-6"
      )}>
        <img
          src="/logo.webp"
          alt="Logo"
          className={cn(
            "transition-all duration-300",
            collapsed ? "h-10 w-10" : "h-12 w-auto"
          )}
        />
        {/* Optionally, add text next to logo when not collapsed */}
        {/* {!collapsed && <span className="font-bold text-lg ml-2">H2OWise</span>} */}
      </div>
      <div className="flex-1 px-2 py-4">
        <nav className="space-y-1" onMouseEnter={navHoverHandler}>
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "hover:bg-sidebar-accent/80 hover:text-sidebar-accent-foreground",
                collapsed && "justify-center px-0"
              )}
            >
              <item.icon className="h-5 w-5" />
              {!collapsed && item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className={cn("mt-auto px-4 py-6 border-t border-sidebar-border", collapsed && "px-2")}> 
        <div className={cn("flex items-center", collapsed ? "justify-center" : "justify-between")}> 
          <Button 
            variant="ghost" 
            size="sm" 
            className={cn("flex items-center gap-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground", collapsed && "justify-center p-0")}
            onClick={handleLogout} // Updated to use handleLogout
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Log Out</span>}
          </Button>
          {!collapsed && <ThemeToggle />}
        </div>
      </div>
    </div>
  );
}
