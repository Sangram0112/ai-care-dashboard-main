import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardSidebar } from "./DashboardSidebar";
import { SuperAdminSidebar } from "./SuperAdminSidebar";
import { UserSidebar } from "./UserSidebar";
import { DashboardHeader } from "./DashboardHeader";

export function RoleBasedLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user } = useAuth();
  const toggle = () => setSidebarOpen(!sidebarOpen);

  const SidebarComponent = user?.role === "superadmin" ? SuperAdminSidebar : user?.role === "admin" ? DashboardSidebar : UserSidebar;

  return (
    <div className="flex min-h-screen">
      <SidebarComponent open={sidebarOpen} onToggle={toggle} />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader onMenuToggle={toggle} />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
