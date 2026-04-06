import { Download, FileCheck, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const templates = [
  { id: "1", name: "Modern Professional", description: "Clean, minimal layout ideal for tech and business roles", type: "PDF", downloads: 245 },
  { id: "2", name: "Creative Designer", description: "Eye-catching layout with creative sections for portfolio links", type: "DOCX", downloads: 189 },
  { id: "3", name: "Tech Specialist", description: "Optimized for technical roles with dedicated skills section", type: "PDF", downloads: 312 },
  { id: "4", name: "Executive Classic", description: "Traditional format preferred by Fortune 500 companies", type: "PDF", downloads: 156 },
  { id: "5", name: "Entry Level", description: "Perfect for fresh graduates with focus on education & internships", type: "DOCX", downloads: 98 },
  { id: "6", name: "Hybrid Format", description: "Combines chronological and functional resume styles", type: "PDF", downloads: 201 },
];

export default function ATSTemplatesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div><h1 className="text-2xl font-bold">ATS Templates</h1><p className="text-muted-foreground text-sm mt-1">Download ATS-optimized resume templates</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((t) => (
          <div key={t.id} className="bg-card rounded-xl border p-6 card-hover">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center"><FileCheck className="h-5 w-5 text-primary" /></div>
              <div><p className="font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.type} • {t.downloads} downloads</p></div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{t.description}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1"><Eye className="h-4 w-4 mr-1" />Preview</Button>
              <Button size="sm" className="flex-1" onClick={() => toast.success(`Downloading ${t.name}...`)}><Download className="h-4 w-4 mr-1" />Download</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
