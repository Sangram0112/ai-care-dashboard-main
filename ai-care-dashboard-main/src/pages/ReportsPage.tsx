import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const reports = [
  { id: 1, fileName: "SJ_Resume_2024.pdf", score: 92, suggestions: ["Add more quantifiable achievements", "Include LinkedIn profile"], date: "2024-03-15" },
  { id: 2, fileName: "MichaelChen_CV.pdf", score: 78, suggestions: ["Improve formatting consistency", "Add technical skills section"], date: "2024-03-15" },
  { id: 3, fileName: "EDavis_Resume.docx", score: 85, suggestions: ["Shorten summary section", "Add relevant certifications"], date: "2024-03-14" },
  { id: 4, fileName: "JWilson_CV.pdf", score: 64, suggestions: ["Remove outdated experience", "Fix grammar issues", "Add keywords from job description"], date: "2024-03-14" },
  { id: 5, fileName: "APatel_Resume.pdf", score: 91, suggestions: ["Consider adding a portfolio link"], date: "2024-03-13" },
];

function getScoreBg(score: number) {
  if (score >= 90) return "bg-success/10 text-success";
  if (score >= 70) return "bg-primary/10 text-primary";
  if (score >= 50) return "bg-warning/10 text-warning";
  return "bg-destructive/10 text-destructive";
}

export default function ReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Resume Reports</h1>
        <p className="text-muted-foreground text-sm mt-1">View analysis reports for all resumes</p>
      </div>

      <div className="grid gap-4">
        {reports.map((report) => (
          <div key={report.id} className="bg-card rounded-xl border p-6 card-hover">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{report.fileName}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{report.date}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {report.suggestions.map((s, i) => (
                      <span key={i} className="text-xs bg-muted rounded-md px-2 py-1">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className={`text-lg font-bold px-3 py-1 rounded-lg ${getScoreBg(report.score)}`}>
                  {report.score}
                </span>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
