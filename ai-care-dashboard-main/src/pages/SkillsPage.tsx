import { Database } from "lucide-react";

const skillCategories = [
  {
    category: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "C++", "Go", "Rust", "Ruby"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React", "Angular", "Vue.js", "Django", "Flask", "Spring Boot", "Next.js", "TailwindCSS"],
  },
  {
    category: "Data & AI",
    skills: ["Machine Learning", "Deep Learning", "NLP", "TensorFlow", "PyTorch", "Pandas", "SQL", "MongoDB"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Terraform", "Linux"],
  },
];

export default function SkillsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Skills Database</h1>
        <p className="text-muted-foreground text-sm mt-1">Tracked skills for ATS scoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="bg-card rounded-xl border p-6 card-hover">
            <div className="flex items-center gap-2 mb-4">
              <Database className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">{cat.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span key={skill} className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
