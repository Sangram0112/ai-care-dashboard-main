import { FileText, BarChart3, FileCheck, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const recentAnalysis = [
  { name: "My_Resume_v3.pdf", score: 82, date: "2024-03-15" },
  { name: "Cover_Letter.pdf", score: 68, date: "2024-03-12" },
  { name: "Resume_Final.docx", score: 91, date: "2024-03-10" },
];

function getScoreColor(score: number) {
  if (score >= 90) return "text-success";
  if (score >= 70) return "text-primary";
  if (score >= 50) return "text-warning";
  return "text-destructive";
}

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your resume analytics overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Resumes Created" value="5" change="+2 this week" changeType="positive" icon={FileText} iconBg="bg-primary/10 text-primary" />
        <StatCard title="Average ATS Score" value="82" change="+5 from last" changeType="positive" icon={BarChart3} iconBg="bg-success/10 text-success" />
        <StatCard title="Templates Used" value="3" change="2 available" changeType="positive" icon={FileCheck} iconBg="bg-warning/10 text-warning" />
        <StatCard title="Improvement" value="+15%" change="From first resume" changeType="positive" icon={TrendingUp} iconBg="bg-info/10 text-info" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/resume-builder")}>
              <FileText className="h-6 w-6 text-primary" /><span className="text-xs">Build Resume</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/resume-analyzer")}>
              <BarChart3 className="h-6 w-6 text-success" /><span className="text-xs">Analyze Resume</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/ats-templates")}>
              <FileCheck className="h-6 w-6 text-warning" /><span className="text-xs">Browse Templates</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/profile")}>
              <TrendingUp className="h-6 w-6 text-info" /><span className="text-xs">View Profile</span>
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-xl border">
          <div className="p-6 border-b"><h3 className="font-semibold">Recent Analyses</h3></div>
          <div className="divide-y">
            {recentAnalysis.map((item, i) => (
              <div key={i} className="p-4 flex items-center justify-between table-row-hover">
                <div><p className="font-medium text-sm">{item.name}</p><p className="text-xs text-muted-foreground">{item.date}</p></div>
                <span className={`font-bold text-lg ${getScoreColor(item.score)}`}>{item.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
