import { Users, FileText, BarChart3, FileCheck } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const barData = [
  { day: "Mon", resumes: 45 },
  { day: "Tue", resumes: 62 },
  { day: "Wed", resumes: 38 },
  { day: "Thu", resumes: 71 },
  { day: "Fri", resumes: 55 },
  { day: "Sat", resumes: 28 },
  { day: "Sun", resumes: 19 },
];

const pieData = [
  { name: "90-100", value: 25, color: "hsl(142, 71%, 45%)" },
  { name: "70-89", value: 40, color: "hsl(217, 91%, 60%)" },
  { name: "50-69", value: 25, color: "hsl(38, 92%, 50%)" },
  { name: "Below 50", value: 10, color: "hsl(0, 84%, 60%)" },
];

const recentActivity = [
  { name: "Sarah Johnson", resume: "SJ_Resume_2024.pdf", score: 92, date: "2024-03-15" },
  { name: "Michael Chen", resume: "MichaelChen_CV.pdf", score: 78, date: "2024-03-15" },
  { name: "Emily Davis", resume: "EDavis_Resume.docx", score: 85, date: "2024-03-14" },
  { name: "James Wilson", resume: "JWilson_CV.pdf", score: 64, date: "2024-03-14" },
  { name: "Aisha Patel", resume: "APatel_Resume.pdf", score: 91, date: "2024-03-13" },
];

function getScoreColor(score: number) {
  if (score >= 90) return "text-success";
  if (score >= 70) return "text-primary";
  if (score >= 50) return "text-warning";
  return "text-destructive";
}

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Welcome back, Admin</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value="2,847"
          change="+12.5% from last month"
          changeType="positive"
          icon={Users}
          iconBg="bg-primary/10 text-primary"
        />
        <StatCard
          title="Resumes Analyzed"
          value="8,432"
          change="+8.2% from last month"
          changeType="positive"
          icon={FileText}
          iconBg="bg-success/10 text-success"
        />
        <StatCard
          title="Average ATS Score"
          value="76.4"
          change="-2.1% from last month"
          changeType="negative"
          icon={BarChart3}
          iconBg="bg-warning/10 text-warning"
        />
        <StatCard
          title="Reports Generated"
          value="1,205"
          change="+18.7% from last month"
          changeType="positive"
          icon={FileCheck}
          iconBg="bg-info/10 text-info"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-xl border p-6">
          <h3 className="font-semibold mb-4">Resumes Analyzed Per Day</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "0.75rem",
                  border: "1px solid hsl(214, 32%, 91%)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              />
              <Bar dataKey="resumes" fill="hsl(217, 91%, 60%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-semibold mb-4">ATS Score Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="45%" outerRadius={80} dataKey="value" label>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card rounded-xl border">
        <div className="p-6 border-b">
          <h3 className="font-semibold">Recent Activity</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">User Name</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Resume Uploaded</th>
                <th className="text-left p-4 font-medium text-muted-foreground">ATS Score</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((item, i) => (
                <tr key={i} className="border-b last:border-0 table-row-hover">
                  <td className="p-4 font-medium">{item.name}</td>
                  <td className="p-4 text-muted-foreground">{item.resume}</td>
                  <td className={`p-4 font-semibold ${getScoreColor(item.score)}`}>{item.score}</td>
                  <td className="p-4 text-muted-foreground">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
