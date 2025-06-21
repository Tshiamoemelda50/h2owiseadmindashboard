import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import React, { useState, useRef } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // true = expanded, false = collapsed
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [openedByHover, setOpenedByHover] = useState(false);
  const sidebarButtonRef = useRef<HTMLButtonElement>(null);

  // Responsive handler for sidebar toggle
  const handleSidebarToggle = () => {
    if (window.innerWidth < 1024) setMobileSidebar((v) => !v);
    else {
      setSidebarOpen((v) => !v);
      setOpenedByHover(false);
    }
  };

  // Open sidebar on hover (desktop only)
  const handleSidebarHover = () => {
    if (!sidebarOpen && window.innerWidth >= 1024) {
      setSidebarOpen(true);
      setOpenedByHover(true);
    }
  };

  // Close sidebar on mouse leave if it was opened by hover
  const handleSidebarMouseLeave = () => {
    if (openedByHover && window.innerWidth >= 1024) {
      setSidebarOpen(false);
      setOpenedByHover(false);
    }
  };

  return (
    <div className="flex h-screen text-[#495057] dark:text-[#F8F9FA] bg-gradient-to-br from-[#CAF0F8] to-[#F8F9FA] dark:from-[#212529] dark:to-[#0077B6] transition-colors duration-300">
      {/* Sidebar: collapsible on desktop, drawer on mobile */}
      <div className="relative" onMouseLeave={handleSidebarMouseLeave}>
        <Sidebar
          className={`hidden lg:flex transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} ${sidebarOpen ? '' : 'min-w-[5rem]'} relative`}
          collapsed={!sidebarOpen}
          // Add a prop to pass the hover handler to the sidebar nav
          navHoverHandler={handleSidebarHover}
        />
        {/* Drawer toggle button inside sidebar when open */}
        {sidebarOpen && (
          <button
            className="absolute top-4 right-4 z-50 p-2 rounded-md hover:bg-sidebar-accent/30"
            onClick={() => { setSidebarOpen(false); setOpenedByHover(false); }}
            aria-label="Close sidebar"
            style={{ pointerEvents: 'auto' }}
          >
            <Menu className="h-6 w-6" />
          </button>
        )}
      </div>
      {/* Mobile Sidebar Drawer with close button */}
      <Sidebar
        className={`fixed top-0 left-0 h-full z-40 bg-sidebar transition-transform duration-300 lg:hidden w-64`}
        onClose={() => setMobileSidebar(false)}
        collapsed={false}
        style={{ transform: mobileSidebar ? 'translateX(0)' : 'translateX(-100%)' }}
      />
      {/* Overlay for mobile when sidebar is open */}
      {mobileSidebar && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setMobileSidebar(false)}
        />
      )}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-[#00B4D8]/20 dark:border-[#00B4D8]/40 px-6 py-3 bg-white/60 dark:bg-[#212529]/60 backdrop-blur-md shadow-md rounded-b-2xl mb-2 transition-all duration-300 min-h-[64px]">
          <div className="flex items-center gap-3">
            <img
              src="/profile-pic.webp"
              alt="User Avatar"
              className="w-10 h-10 rounded-full shadow-lg border-2 border-[#00B4D8] bg-white/80 dark:bg-[#212529]/80"
            />
            <div>
              <h1 className="text-lg font-extrabold text-[#0077B6] dark:text-[#CAF0F8]">Hi, Tshifhiwa 👋</h1>
              <p className="text-xs text-[#00B4D8] dark:text-[#90e0ef] font-medium">Welcome to your H2OWise dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-4 w-4 text-[#00B4D8] dark:text-[#90e0ef]" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-56 pl-8 rounded-full bg-white/70 dark:bg-[#212529]/70 border border-[#00B4D8]/30 dark:border-[#00B4D8]/40 focus:border-[#00B4D8] text-[#212529] dark:text-[#F8F9FA] shadow-sm transition-colors duration-300"
              />
            </div>
            <ThemeToggle />
          </div>
        </header>
        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
