import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "superadmin" | "admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: (User & { password: string })[] = [
  { id: "1", name: "Super Admin", email: "superadmin@resumeai.com", password: "admin123", role: "superadmin" },
  { id: "2", name: "Admin User", email: "admin@resumeai.com", password: "admin123", role: "admin" },
  { id: "3", name: "John Doe", email: "user@resumeai.com", password: "user123", role: "user" },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("resume_ai_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const allUsers = JSON.parse(localStorage.getItem("resume_ai_all_users") || "[]") as (User & { password: string })[];
    const combined = [...MOCK_USERS, ...allUsers];
    const found = combined.find((u) => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem("resume_ai_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string, role: UserRole): Promise<boolean> => {
    const allUsers = JSON.parse(localStorage.getItem("resume_ai_all_users") || "[]") as (User & { password: string })[];
    const combined = [...MOCK_USERS, ...allUsers];
    if (combined.find((u) => u.email === email)) return false;
    const newUser = { id: crypto.randomUUID(), name, email, password, role };
    allUsers.push(newUser);
    localStorage.setItem("resume_ai_all_users", JSON.stringify(allUsers));
    const { password: _, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem("resume_ai_user", JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("resume_ai_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
