import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Brain, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      toast.success("Welcome back!");
      navigate("/");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar items-center justify-center p-12">
        <div className="max-w-md text-center">
          <Brain className="h-16 w-16 text-sidebar-primary mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-sidebar-foreground mb-4">AI Resume Analyzer</h1>
          <p className="text-sidebar-foreground/70 text-lg">
            Optimize your resume with AI-powered ATS scoring, keyword analysis, and smart suggestions.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-sidebar-foreground/60 text-sm">
            <div className="bg-sidebar-accent rounded-lg p-3">
              <p className="font-semibold text-sidebar-primary text-xl">8K+</p>
              <p>Resumes Analyzed</p>
            </div>
            <div className="bg-sidebar-accent rounded-lg p-3">
              <p className="font-semibold text-sidebar-primary text-xl">95%</p>
              <p>Satisfaction</p>
            </div>
            <div className="bg-sidebar-accent rounded-lg p-3">
              <p className="font-semibold text-sidebar-primary text-xl">76</p>
              <p>Avg ATS Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center mb-8">
            <Brain className="h-10 w-10 text-primary mr-2" />
            <span className="text-2xl font-bold">AI Resume</span>
          </div>
          <h2 className="text-2xl font-bold mb-1">Sign in to your account</h2>
          <p className="text-muted-foreground mb-6">Enter your credentials to access the dashboard</p>

          <div className="bg-muted/50 rounded-lg p-3 mb-6 text-xs text-muted-foreground space-y-1">
            <p className="font-medium text-foreground">Demo Accounts:</p>
            <p>Super Admin: superadmin@resumeai.com / admin123</p>
            <p>Admin: admin@resumeai.com / admin123</p>
            <p>User: user@resumeai.com / user123</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary font-medium hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
