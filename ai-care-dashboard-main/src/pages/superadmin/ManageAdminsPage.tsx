import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DeleteModal } from "@/components/DeleteModal";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";

const initialAdmins = [
  { id: "a1", name: "Admin User", email: "admin@resumeai.com", created: "2024-01-10" },
  { id: "a2", name: "Jane Smith", email: "jane@resumeai.com", created: "2024-02-15" },
  { id: "a3", name: "Bob Lee", email: "bob@resumeai.com", created: "2024-03-01" },
];

export default function ManageAdminsPage() {
  const [admins, setAdmins] = useState(initialAdmins);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleCreate = () => {
    if (!form.name || !form.email || !form.password) { toast.error("All fields required"); return; }
    setAdmins([...admins, { id: crypto.randomUUID(), name: form.name, email: form.email, created: new Date().toISOString().slice(0, 10) }]);
    setForm({ name: "", email: "", password: "" });
    setOpen(false);
    toast.success("Admin created");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Admins</h1>
          <p className="text-muted-foreground text-sm mt-1">Create and manage admin accounts</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Add Admin</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create Admin Account</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="space-y-2"><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div className="space-y-2"><Label>Password</Label><Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
              <Button onClick={handleCreate} className="w-full">Create Admin</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-muted/50">
            <th className="text-left p-4 font-medium text-muted-foreground">Name</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Email</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Created</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
          </tr></thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id} className="border-b last:border-0 table-row-hover">
                <td className="p-4 font-medium">{admin.name}</td>
                <td className="p-4 text-muted-foreground">{admin.email}</td>
                <td className="p-4 text-muted-foreground">{admin.created}</td>
                <td className="p-4">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(admin.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DeleteModal open={deleteId !== null} onClose={() => setDeleteId(null)} onConfirm={() => { setAdmins(admins.filter((a) => a.id !== deleteId)); setDeleteId(null); toast.success("Admin deleted"); }} title="Delete Admin" description="This will permanently remove this admin account." />
    </div>
  );
}
