import { useState, useRef } from "react";
import { Upload, Trash2, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteModal } from "@/components/DeleteModal";

const initialTemplates = [
  { id: 1, name: "Software Engineer Template", type: "PDF", size: "245 KB", date: "2024-03-10" },
  { id: 2, name: "Data Scientist Template", type: "DOCX", size: "312 KB", date: "2024-03-08" },
  { id: 3, name: "Product Manager Template", type: "PDF", size: "198 KB", date: "2024-03-05" },
  { id: 4, name: "UX Designer Template", type: "PDF", size: "276 KB", date: "2024-03-01" },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState(initialTemplates);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDelete = () => {
    setTemplates(templates.filter((t) => t.id !== deleteId));
    setDeleteId(null);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const newTemplate = {
      id: Date.now(),
      name: file.name.replace(/\.[^.]+$/, ""),
      type: file.name.split(".").pop()?.toUpperCase() || "PDF",
      size: `${Math.round(file.size / 1024)} KB`,
      date: new Date().toISOString().split("T")[0],
    };
    setTemplates([newTemplate, ...templates]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ATS Templates</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage resume scoring templates</p>
        </div>
        <div>
          <input ref={fileRef} type="file" accept=".pdf,.docx" className="hidden" onChange={handleUpload} />
          <Button onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" /> Upload Template
          </Button>
        </div>
      </div>

      {/* Upload area */}
      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed rounded-xl p-10 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
      >
        <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
        <p className="font-medium">Drop a template file here or click to upload</p>
        <p className="text-xs text-muted-foreground mt-1">Supports PDF and DOCX</p>
      </div>

      {/* Template list */}
      <div className="bg-card rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">Template Name</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Type</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Size</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Date</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {templates.map((t) => (
                <tr key={t.id} className="border-b last:border-0 table-row-hover">
                  <td className="p-4 font-medium flex items-center gap-2">
                    <FileCheck className="h-4 w-4 text-primary" />
                    {t.name}
                  </td>
                  <td className="p-4">
                    <span className="bg-muted rounded px-2 py-0.5 text-xs font-medium">{t.type}</span>
                  </td>
                  <td className="p-4 text-muted-foreground">{t.size}</td>
                  <td className="p-4 text-muted-foreground">{t.date}</td>
                  <td className="p-4">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(t.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
        title="Delete Template"
        description="This will permanently remove this template."
      />
    </div>
  );
}
