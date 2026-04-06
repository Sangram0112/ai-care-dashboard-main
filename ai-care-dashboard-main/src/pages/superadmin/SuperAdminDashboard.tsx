import { Users, FileText, BarChart3, UserCog } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const barData = [
  { day: "Mon", resumes: 45 }, { day: "Tue", resumes: 62 }, { day: "Wed", resumes: 38 },
  { day: "Thu", resumes: 71 }, { day: "Fri", resumes: 55 }, { day: "Sat", resumes: 28 }, { day: "Sun", resumes: 19 },
];
const pieData = [
  { name: "90-100", value: 25, color: "hsl(142, 71%, 45%)" },
  { name: "70-89", value: 40, color: "hsl(217, 91%, 60%)" },
  { name: "50-69", value: 25, color: "hsl(38, 92%, 50%)" },
  { name: "Below 50", value: 10, color: "hsl(0, 84%, 60%)" },
];

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Super Admin Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">System overview and management</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value="2,847" change="+12.5%" changeType="positive" icon={Users} iconBg="bg-primary/10 text-primary" />
        <StatCard title="Total Admins" value="12" change="+2 this month" changeType="positive" icon={UserCog} iconBg="bg-success/10 text-success" />
        <StatCard title="Resumes Analyzed" value="8,432" change="+8.2%" changeType="positive" icon={FileText} iconBg="bg-warning/10 text-warning" />
        <StatCard title="Reports Generated" value="1,205" change="+18.7%" changeType="positive" icon={BarChart3} iconBg="bg-info/10 text-info" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-xl border p-6">
          <h3 className="font-semibold mb-4">Resumes Analyzed Per Day</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(214, 32%, 91%)" }} />
              <Bar dataKey="resumes" fill="hsl(217, 91%, 60%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-semibold mb-4">ATS Score Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="45%" outerRadius={80} dataKey="value" label>
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Legend /><Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
