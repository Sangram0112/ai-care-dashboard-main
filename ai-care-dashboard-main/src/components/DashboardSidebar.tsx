import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, FileText, FileCheck, Database, Settings, LogOut, Brain, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Users, label: "Users", path: "/users" },
  { icon: FileText, label: "Resume Reports", path: "/reports" },
  { icon: FileCheck, label: "ATS Templates", path: "/templates" },
  { icon: Database, label: "Skills Database", path: "/skills" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

interface Props { open: boolean; onToggle: () => void; }

export function DashboardSidebar({ open, onToggle }: Props) {
  const { logout } = useAuth();
  return (
    <aside className={cn("bg-sidebar text-sidebar-foreground flex flex-col transition-all duration-300 relative shrink-0", open ? "w-64" : "w-16")}>
      <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
        <Brain className="h-8 w-8 text-sidebar-primary shrink-0" />
        {open && <span className="ml-3 text-lg font-bold tracking-tight">Admin Panel</span>}
      </div>
      <button onClick={onToggle} className="absolute -right-3 top-20 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:scale-110 transition-transform z-10">
        <ChevronLeft className={cn("h-3.5 w-3.5 transition-transform", !open && "rotate-180")} />
      </button>
      <nav className="flex-1 py-4 space-y-1 px-2">
        {menuItems.map((item) => (
          <NavLink key={item.path} to={item.path} end={item.path === "/"} className={({ isActive }) => cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors", isActive ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground")}>
            <item.icon className="h-5 w-5 shrink-0" />
            {open && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="p-2 border-t border-sidebar-border">
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-destructive/20 hover:text-destructive transition-colors w-full">
          <LogOut className="h-5 w-5 shrink-0" />
          {open && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
