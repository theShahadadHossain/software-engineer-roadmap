import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FolderKanban, Github, Link as LinkIcon } from "lucide-react";
import { projects, phases, findTaskLabel } from "@/lib/roadmap-data";
import { useProgress } from "@/lib/progress-store";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/projects")({ component: ProjectsPage });

function findProjectTaskId(name: string) {
  for (const p of phases) for (const s of p.sections) for (const t of s.tasks) if (t.label === name) return t.id;
  return null;
}

function ProjectsPage() {
  const { completed, toggle, notes, setNote } = useProgress();
  const [q, setQ] = useState("");
  const [phase, setPhase] = useState<string>("all");

  const filtered = useMemo(
    () => projects.filter((p) =>
      (phase === "all" || p.phase === phase) &&
      p.name.toLowerCase().includes(q.toLowerCase())
    ),
    [q, phase]
  );

  const done = projects.filter((p) => {
    const id = findProjectTaskId(p.name);
    return id && completed[id];
  }).length;
  const pct = Math.round((done / projects.length) * 100);

  return (
    <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Backend Projects</p>
          <h1 className="text-2xl font-bold sm:text-3xl">Portfolio Tracker</h1>
          <p className="text-muted-foreground">Ship all 12 projects to become undeniable.</p>
        </div>
        <div className="flex items-center gap-2">
          <FolderKanban className="h-5 w-5 text-primary" />
          <div className="min-w-[200px]">
            <div className="flex justify-between text-xs text-muted-foreground"><span>Portfolio progress</span><span>{done}/{projects.length}</span></div>
            <Progress value={pct} className="h-2" />
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects…" className="h-9 max-w-xs" />
        <Tabs value={phase} onValueChange={setPhase}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="phase-1">Phase 1</TabsTrigger>
            <TabsTrigger value="phase-2">Phase 2</TabsTrigger>
            <TabsTrigger value="phase-3">Phase 3</TabsTrigger>
          </TabsList>
          <TabsContent value={phase} />
        </Tabs>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pr) => {
          const taskId = findProjectTaskId(pr.name);
          const isDone = taskId ? !!completed[taskId] : false;
          const noteKey = `project:${pr.id}`;
          const repoKey = `project-repo:${pr.id}`;
          return (
            <Card key={pr.id} className={isDone ? "border-success/40" : ""}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Checkbox
                      checked={isDone}
                      onCheckedChange={() => taskId && toggle(taskId, pr.name)}
                    />
                    <p className={`truncate font-medium ${isDone ? "line-through text-muted-foreground" : ""}`}>{pr.name}</p>
                  </div>
                  <Badge variant="outline">{pr.phase.replace("-", " ")}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-muted-foreground" />
                  <Input
                    className="h-8"
                    placeholder="Repo URL"
                    defaultValue={notes[repoKey] ?? ""}
                    onBlur={(e) => setNote(repoKey, e.target.value)}
                  />
                  {notes[repoKey] && (
                    <a href={notes[repoKey]} target="_blank" rel="noreferrer" className="text-primary hover:opacity-80">
                      <LinkIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <Textarea
                  rows={3}
                  placeholder="Notes, features, tech stack…"
                  defaultValue={notes[noteKey] ?? ""}
                  onBlur={(e) => setNote(noteKey, e.target.value)}
                />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export { findTaskLabel };