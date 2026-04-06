import { useState } from "react";
import { Upload, Trash2, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteModal } from "@/components/DeleteModal";
import { toast } from "sonner";

const initialTemplates = [
  { id: "1", name: "Modern Professional", type: "PDF", uploaded: "2024-03-10", downloads: 245 },
  { id: "2", name: "Creative Designer", type: "DOCX", uploaded: "2024-03-08", downloads: 189 },
  { id: "3", name: "Tech Specialist", type: "PDF", uploaded: "2024-03-05", downloads: 312 },
  { id: "4", name: "Executive Classic", type: "PDF", uploaded: "2024-02-28", downloads: 156 },
];

export default function ManageTemplatesPage() {
  const [templates, setTemplates] = useState(initialTemplates);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleUpload = () => {
    const newTemplate = { id: crypto.randomUUID(), name: `Template_${Date.now()}`, type: "PDF", uploaded: new Date().toISOString().slice(0, 10), downloads: 0 };
    setTemplates([newTemplate, ...templates]);
    toast.success("Template uploaded");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Manage Templates</h1><p className="text-muted-foreground text-sm mt-1">Upload and manage ATS templates</p></div>
        <Button onClick={handleUpload}><Upload className="h-4 w-4 mr-2" />Upload Template</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((t) => (
          <div key={t.id} className="bg-card rounded-xl border p-5 card-hover">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center"><FileCheck className="h-5 w-5 text-primary" /></div>
                <div><p className="font-medium">{t.name}</p><p className="text-xs text-muted-foreground">{t.type} • {t.uploaded}</p></div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(t.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
            <p className="text-sm text-muted-foreground mt-3">{t.downloads} downloads</p>
          </div>
        ))}
      </div>
      <DeleteModal open={deleteId !== null} onClose={() => setDeleteId(null)} onConfirm={() => { setTemplates(templates.filter((t) => t.id !== deleteId)); setDeleteId(null); toast.success("Template deleted"); }} title="Delete Template" description="This will permanently remove this template." />
    </div>
  );
}
