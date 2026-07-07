import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { FileText } from "lucide-react";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/resume")({ component: ResumePage });

const checklist = [
  { id: "resume-header", label: "One-page resume with clear header (name, role, links)" },
  { id: "resume-summary", label: "3-line professional summary" },
  { id: "resume-projects", label: "3 flagship projects with impact and stack" },
  { id: "resume-experience", label: "Experience with bullet points using action verbs + metrics" },
  { id: "resume-skills", label: "Skills section grouped by category" },
  { id: "resume-github", label: "GitHub profile pinned with best repos" },
  { id: "resume-readme", label: "Every repo has a beautiful README" },
  { id: "resume-portfolio", label: "Personal portfolio site live" },
  { id: "resume-linkedin", label: "LinkedIn fully filled out and consistent with resume" },
  { id: "resume-cover", label: "Reusable cover letter template" },
  { id: "resume-ats", label: "ATS-friendly (no columns, no images)" },
  { id: "resume-review", label: "Reviewed by a senior engineer" },
];

function ResumePage() {
  const { completed, toggle, notes, setNote } = useProgress();
  const done = checklist.filter((c) => completed[c.id]).length;

  return (
    <div className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground"><FileText className="h-6 w-6" /></div>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">Resume & Portfolio</h1>
          <p className="text-muted-foreground">Your public surface area. {done}/{checklist.length} shipped.</p>
        </div>
      </header>

      <Card>
        <CardHeader><h2 className="font-semibold">Public links</h2></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {[
            { k: "link-portfolio", l: "Portfolio URL" },
            { k: "link-github", l: "GitHub URL" },
            { k: "link-linkedin", l: "LinkedIn URL" },
            { k: "link-resume", l: "Resume PDF URL" },
          ].map((f) => (
            <div key={f.k}>
              <p className="mb-1 text-xs text-muted-foreground">{f.l}</p>
              <Input defaultValue={notes[f.k] ?? ""} onBlur={(e) => setNote(f.k, e.target.value)} placeholder="https://…" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-semibold">Checklist</h2></CardHeader>
        <CardContent className="space-y-1">
          {checklist.map((c) => (
            <label key={c.id} className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 hover:bg-accent/40">
              <Checkbox checked={!!completed[c.id]} onCheckedChange={() => toggle(c.id, c.label)} />
              <span className={cn("text-sm", completed[c.id] && "text-muted-foreground line-through")}>{c.label}</span>
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-semibold">Personal notes</h2></CardHeader>
        <CardContent>
          <Textarea rows={8} defaultValue={notes["resume-notes"] ?? ""} onBlur={(e) => setNote("resume-notes", e.target.value)} placeholder="Draft your summary, keywords, target companies…" />
        </CardContent>
      </Card>
    </div>
  );
}