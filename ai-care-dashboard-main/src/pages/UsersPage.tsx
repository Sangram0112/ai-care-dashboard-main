import { useState } from "react";
import { Eye, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteModal } from "@/components/DeleteModal";

const usersData = [
  { id: 1, name: "Sarah Johnson", email: "sarah@example.com", role: "Premium", resumes: 12 },
  { id: 2, name: "Michael Chen", email: "michael@example.com", role: "Free", resumes: 3 },
  { id: 3, name: "Emily Davis", email: "emily@example.com", role: "Premium", resumes: 8 },
  { id: 4, name: "James Wilson", email: "james@example.com", role: "Enterprise", resumes: 24 },
  { id: 5, name: "Aisha Patel", email: "aisha@example.com", role: "Free", resumes: 1 },
  { id: 6, name: "Robert Brown", email: "robert@example.com", role: "Premium", resumes: 15 },
];

export default function UsersPage() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [users, setUsers] = useState(usersData);

  const handleDelete = () => {
    setUsers(users.filter((u) => u.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage registered users</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input placeholder="Search users..." className="h-9 w-56 rounded-lg border bg-card pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </div>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Email</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Role</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Resumes</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b last:border-0 table-row-hover">
                  <td className="p-4 font-medium">{user.name}</td>
                  <td className="p-4 text-muted-foreground">{user.email}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.role === "Enterprise" ? "bg-primary/10 text-primary" :
                      user.role === "Premium" ? "bg-success/10 text-success" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">{user.resumes}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(user.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteModal
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete User"
        description="This will permanently delete this user and all their data."
      />
    </div>
  );
}
