import { useState } from "react";
import { Upload, FileText, CheckCircle, AlertTriangle, XCircle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

interface AnalysisResult {
  score: number;
  missingKeywords: string[];
  suggestions: string[];
  formattingIssues: string[];
  strengths: string[];
}

const mockAnalysis: AnalysisResult = {
  score: 74,
  missingKeywords: ["Cloud Computing", "CI/CD", "Agile", "Data Structures", "REST API"],
  suggestions: [
    "Add quantifiable achievements (e.g., 'Increased performance by 30%')",
    "Include a professional summary section",
    "Add relevant certifications",
    "Use more action verbs like 'Led', 'Developed', 'Implemented'",
  ],
  formattingIssues: [
    "Inconsistent date format detected",
    "Resume exceeds 2 pages — consider trimming",
    "Missing contact information section",
  ],
  strengths: [
    "Strong technical skills section",
    "Good use of bullet points",
    "Relevant work experience included",
  ],
};

function getScoreColor(score: number) {
  if (score >= 90) return "text-success";
  if (score >= 70) return "text-primary";
  if (score >= 50) return "text-warning";
  return "text-destructive";
}

function getProgressColor(score: number) {
  if (score >= 90) return "[&>div]:bg-success";
  if (score >= 70) return "[&>div]:bg-primary";
  if (score >= 50) return "[&>div]:bg-warning";
  return "[&>div]:bg-destructive";
}

export default function ResumeAnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!file) { toast.error("Please upload a resume first"); return; }
    setAnalyzing(true);
    setTimeout(() => {
      setResult(mockAnalysis);
      setAnalyzing(false);
      toast.success("Analysis complete!");
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div><h1 className="text-2xl font-bold">Resume Analyzer</h1><p className="text-muted-foreground text-sm mt-1">Get your ATS score and improvement suggestions</p></div>

      {/* Upload */}
      <div className="bg-card rounded-xl border p-8">
        <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setFile(f); }}>
          <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="font-medium mb-1">Drag & drop your resume here</p>
          <p className="text-sm text-muted-foreground mb-4">Supports PDF and DOCX files</p>
          <label>
            <input type="file" accept=".pdf,.docx,.doc" className="hidden" onChange={(e) => { if (e.target.files?.[0]) setFile(e.target.files[0]); }} />
            <Button variant="outline" asChild><span>Browse Files</span></Button>
          </label>
        </div>
        {file && (
          <div className="mt-4 flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3"><FileText className="h-5 w-5 text-primary" /><div><p className="text-sm font-medium">{file.name}</p><p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p></div></div>
            <Button onClick={handleAnalyze} disabled={analyzing}>{analyzing ? "Analyzing..." : "Analyze Resume"}</Button>
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Score */}
          <div className="bg-card rounded-xl border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">ATS Score</h3>
              <span className={`text-4xl font-bold ${getScoreColor(result.score)}`}>{result.score}/100</span>
            </div>
            <Progress value={result.score} className={`h-3 ${getProgressColor(result.score)}`} />
            <p className="text-sm text-muted-foreground mt-2">{result.score >= 80 ? "Great! Your resume is well optimized." : result.score >= 60 ? "Good, but there's room for improvement." : "Your resume needs significant improvements."}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-card rounded-xl border p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4"><CheckCircle className="h-5 w-5 text-success" />Strengths</h3>
              <ul className="space-y-2">{result.strengths.map((s, i) => <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle className="h-4 w-4 text-success mt-0.5 shrink-0" />{s}</li>)}</ul>
            </div>

            {/* Missing Keywords */}
            <div className="bg-card rounded-xl border p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4"><AlertTriangle className="h-5 w-5 text-warning" />Missing Keywords</h3>
              <div className="flex flex-wrap gap-2">{result.missingKeywords.map((kw, i) => <span key={i} className="bg-warning/10 text-warning rounded-full px-3 py-1 text-xs font-medium">{kw}</span>)}</div>
            </div>

            {/* Suggestions */}
            <div className="bg-card rounded-xl border p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4"><Lightbulb className="h-5 w-5 text-primary" />Suggestions</h3>
              <ul className="space-y-2">{result.suggestions.map((s, i) => <li key={i} className="flex items-start gap-2 text-sm"><Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />{s}</li>)}</ul>
            </div>

            {/* Formatting Issues */}
            <div className="bg-card rounded-xl border p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4"><XCircle className="h-5 w-5 text-destructive" />Formatting Issues</h3>
              <ul className="space-y-2">{result.formattingIssues.map((issue, i) => <li key={i} className="flex items-start gap-2 text-sm"><XCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />{issue}</li>)}</ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
