import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Download, Save } from "lucide-react";
import { toast } from "sonner";

interface Experience { title: string; company: string; duration: string; description: string; }
interface Education { degree: string; school: string; year: string; }

export default function ResumeBuilderPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([{ title: "", company: "", duration: "", description: "" }]);
  const [education, setEducation] = useState<Education[]>([{ degree: "", school: "", year: "" }]);

  const addExperience = () => setExperiences([...experiences, { title: "", company: "", duration: "", description: "" }]);
  const addEducation = () => setEducation([...education, { degree: "", school: "", year: "" }]);
  const updateExp = (i: number, field: keyof Experience, value: string) => { const copy = [...experiences]; copy[i] = { ...copy[i], [field]: value }; setExperiences(copy); };
  const updateEdu = (i: number, field: keyof Education, value: string) => { const copy = [...education]; copy[i] = { ...copy[i], [field]: value }; setEducation(copy); };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Resume Builder</h1><p className="text-muted-foreground text-sm mt-1">Create your professional resume</p></div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.success("Resume saved!")}><Save className="h-4 w-4 mr-2" />Save</Button>
          <Button onClick={() => toast.success("Resume downloaded!")}><Download className="h-4 w-4 mr-2" />Download PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border p-6 space-y-4">
            <h3 className="font-semibold">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Full Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" /></div>
              <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" /></div>
              <div className="space-y-2 sm:col-span-2"><Label>Phone</Label><Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" /></div>
            </div>
          </div>

          <div className="bg-card rounded-xl border p-6 space-y-4">
            <h3 className="font-semibold">Professional Summary</h3>
            <Textarea value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Brief summary of your professional background..." rows={4} />
          </div>

          <div className="bg-card rounded-xl border p-6 space-y-4">
            <div className="flex items-center justify-between"><h3 className="font-semibold">Work Experience</h3><Button variant="ghost" size="sm" onClick={addExperience}><Plus className="h-4 w-4 mr-1" />Add</Button></div>
            {experiences.map((exp, i) => (
              <div key={i} className="space-y-3 p-4 bg-muted/30 rounded-lg relative">
                {experiences.length > 1 && <button onClick={() => setExperiences(experiences.filter((_, j) => j !== i))} className="absolute top-3 right-3 text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1"><Label className="text-xs">Job Title</Label><Input value={exp.title} onChange={(e) => updateExp(i, "title", e.target.value)} placeholder="Software Engineer" /></div>
                  <div className="space-y-1"><Label className="text-xs">Company</Label><Input value={exp.company} onChange={(e) => updateExp(i, "company", e.target.value)} placeholder="Google" /></div>
                </div>
                <div className="space-y-1"><Label className="text-xs">Duration</Label><Input value={exp.duration} onChange={(e) => updateExp(i, "duration", e.target.value)} placeholder="Jan 2020 - Present" /></div>
                <div className="space-y-1"><Label className="text-xs">Description</Label><Textarea value={exp.description} onChange={(e) => updateExp(i, "description", e.target.value)} placeholder="Key achievements..." rows={2} /></div>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-xl border p-6 space-y-4">
            <div className="flex items-center justify-between"><h3 className="font-semibold">Education</h3><Button variant="ghost" size="sm" onClick={addEducation}><Plus className="h-4 w-4 mr-1" />Add</Button></div>
            {education.map((edu, i) => (
              <div key={i} className="space-y-3 p-4 bg-muted/30 rounded-lg relative">
                {education.length > 1 && <button onClick={() => setEducation(education.filter((_, j) => j !== i))} className="absolute top-3 right-3 text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1"><Label className="text-xs">Degree</Label><Input value={edu.degree} onChange={(e) => updateEdu(i, "degree", e.target.value)} placeholder="B.S. Computer Science" /></div>
                  <div className="space-y-1"><Label className="text-xs">School</Label><Input value={edu.school} onChange={(e) => updateEdu(i, "school", e.target.value)} placeholder="MIT" /></div>
                </div>
                <div className="space-y-1"><Label className="text-xs">Year</Label><Input value={edu.year} onChange={(e) => updateEdu(i, "year", e.target.value)} placeholder="2016 - 2020" /></div>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-xl border p-6 space-y-4">
            <h3 className="font-semibold">Skills</h3>
            <Textarea value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="React, TypeScript, Node.js, Python..." rows={3} />
          </div>
        </div>

        {/* Preview */}
        <div className="bg-card rounded-xl border p-8 h-fit sticky top-6">
          <div className="border-b pb-4 mb-4">
            <h2 className="text-2xl font-bold">{name || "Your Name"}</h2>
            <p className="text-muted-foreground text-sm">{[email, phone].filter(Boolean).join(" • ") || "email@example.com • +1 (555) 000-0000"}</p>
          </div>
          {summary && <div className="mb-4"><h4 className="font-semibold text-sm uppercase text-muted-foreground mb-1">Summary</h4><p className="text-sm">{summary}</p></div>}
          {experiences.some((e) => e.title) && (
            <div className="mb-4"><h4 className="font-semibold text-sm uppercase text-muted-foreground mb-2">Experience</h4>
              {experiences.filter((e) => e.title).map((exp, i) => (
                <div key={i} className="mb-3"><p className="font-medium text-sm">{exp.title}{exp.company && ` at ${exp.company}`}</p>{exp.duration && <p className="text-xs text-muted-foreground">{exp.duration}</p>}{exp.description && <p className="text-sm mt-1">{exp.description}</p>}</div>
              ))}
            </div>
          )}
          {education.some((e) => e.degree) && (
            <div className="mb-4"><h4 className="font-semibold text-sm uppercase text-muted-foreground mb-2">Education</h4>
              {education.filter((e) => e.degree).map((edu, i) => (
                <div key={i} className="mb-2"><p className="font-medium text-sm">{edu.degree}{edu.school && ` — ${edu.school}`}</p>{edu.year && <p className="text-xs text-muted-foreground">{edu.year}</p>}</div>
              ))}
            </div>
          )}
          {skills && <div><h4 className="font-semibold text-sm uppercase text-muted-foreground mb-1">Skills</h4><p className="text-sm">{skills}</p></div>}
        </div>
      </div>
    </div>
  );
}
