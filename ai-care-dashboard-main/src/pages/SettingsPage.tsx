import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage application preferences</p>
      </div>

      <div className="bg-card rounded-xl border p-6 space-y-4">
        <h3 className="font-semibold">Profile</h3>
        <div className="grid gap-4">
          <div>
            <label className="text-sm font-medium">Display Name</label>
            <input defaultValue="Admin User" className="mt-1 w-full h-10 rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input defaultValue="admin@resumeai.com" className="mt-1 w-full h-10 rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <div className="bg-card rounded-xl border p-6 space-y-4">
        <h3 className="font-semibold">Notifications</h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" defaultChecked className="h-4 w-4 rounded border accent-primary" />
          <span className="text-sm">Email notifications for new signups</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" defaultChecked className="h-4 w-4 rounded border accent-primary" />
          <span className="text-sm">Weekly analytics digest</span>
        </label>
      </div>

      <div className="bg-card rounded-xl border p-6 space-y-4 border-destructive/30">
        <h3 className="font-semibold text-destructive">Danger Zone</h3>
        <p className="text-sm text-muted-foreground">Permanently delete all data and reset the application.</p>
        <Button variant="destructive">Reset Application</Button>
      </div>
    </div>
  );
}
