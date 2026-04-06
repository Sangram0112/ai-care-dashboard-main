import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { RoleBasedLayout } from "@/components/RoleBasedLayout";

// Auth pages
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFound from "./pages/NotFound";

// SuperAdmin pages
import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard";
import ManageAdminsPage from "./pages/superadmin/ManageAdminsPage";
import ManageUsersPage from "./pages/superadmin/ManageUsersPage";
import ManageTemplatesPage from "./pages/superadmin/ManageTemplatesPage";
import ReportsPage from "./pages/ReportsPage";

// Admin pages
import AdminDashboard from "./pages/Index";
import UsersPage from "./pages/UsersPage";
import TemplatesPage from "./pages/TemplatesPage";
import SkillsPage from "./pages/SkillsPage";
import SettingsPage from "./pages/SettingsPage";

// User pages
import UserDashboard from "./pages/user/UserDashboard";
import ResumeBuilderPage from "./pages/user/ResumeBuilderPage";
import ResumeAnalyzerPage from "./pages/user/ResumeAnalyzerPage";
import ATSTemplatesPage from "./pages/user/ATSTemplatesPage";
import ProfilePage from "./pages/user/ProfilePage";

const queryClient = new QueryClient();

function RoleDashboard() {
  const { user } = useAuth();
  if (user?.role === "superadmin") return <SuperAdminDashboard />;
  if (user?.role === "admin") return <AdminDashboard />;
  return <UserDashboard />;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/" replace /> : <RegisterPage />} />

      <Route element={<ProtectedRoute><RoleBasedLayout /></ProtectedRoute>}>
        <Route path="/" element={<RoleDashboard />} />

        {/* SuperAdmin routes */}
        <Route path="/manage-admins" element={<ProtectedRoute allowedRoles={["superadmin"]}><ManageAdminsPage /></ProtectedRoute>} />
        <Route path="/manage-users" element={<ProtectedRoute allowedRoles={["superadmin"]}><ManageUsersPage /></ProtectedRoute>} />
        <Route path="/manage-templates" element={<ProtectedRoute allowedRoles={["superadmin"]}><ManageTemplatesPage /></ProtectedRoute>} />

        {/* Admin routes */}
        <Route path="/users" element={<ProtectedRoute allowedRoles={["admin", "superadmin"]}><UsersPage /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute allowedRoles={["admin", "superadmin"]}><ReportsPage /></ProtectedRoute>} />
        <Route path="/templates" element={<ProtectedRoute allowedRoles={["admin", "superadmin"]}><TemplatesPage /></ProtectedRoute>} />
        <Route path="/skills" element={<ProtectedRoute allowedRoles={["admin", "superadmin"]}><SkillsPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute allowedRoles={["admin", "superadmin"]}><SettingsPage /></ProtectedRoute>} />

        {/* User routes */}
        <Route path="/resume-builder" element={<ProtectedRoute allowedRoles={["user"]}><ResumeBuilderPage /></ProtectedRoute>} />
        <Route path="/resume-analyzer" element={<ProtectedRoute allowedRoles={["user"]}><ResumeAnalyzerPage /></ProtectedRoute>} />
        <Route path="/ats-templates" element={<ProtectedRoute allowedRoles={["user"]}><ATSTemplatesPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRoles={["user"]}><ProfilePage /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
