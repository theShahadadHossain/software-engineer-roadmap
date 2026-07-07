import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TaskItem } from "@/components/TaskItem";
import { phases, findTaskLabel } from "@/lib/roadmap-data";
import { useCompletion } from "@/lib/progress-store";
import { Mic, Sparkles } from "lucide-react";

export const Route = createFileRoute("/interview")({ component: InterviewPage });

function InterviewPage() {
  const firstJob = phases.find((p) => p.slug === "phase-2")!.sections.find((s) => s.id === "p2-interview")!;
  const bigTech = phases.find((p) => p.slug === "phase-6")!;
  const firstJobIds = firstJob.tasks.map((t) => t.id);
  const first = useCompletion(firstJobIds);
  const bigTechIds = bigTech.sections.flatMap((s) => s.tasks.map((t) => t.id));
  const big = useCompletion(bigTechIds);

  return (
    <div className="mx-auto max-w-5xl space-y-5 p-4 sm:p-6">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground"><Mic className="h-6 w-6" /></div>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">Interview Preparation</h1>
          <p className="text-muted-foreground">Two tracks: First Job Ready and Big Tech Ready.</p>
        </div>
      </header>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2"><Badge>First Job Ready</Badge><h2 className="font-semibold">Junior Backend interview checklist</h2></div>
            <span className="text-sm tabular-nums text-muted-foreground">{first.done}/{first.total} · {first.pct}%</span>
          </div>
          <Progress value={first.pct} className="mt-2 h-2" />
        </CardHeader>
        <CardContent className="grid gap-1 sm:grid-cols-2">
          {firstJob.tasks.map((t) => <TaskItem key={t.id} id={t.id} label={t.label} />)}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2"><Badge className="gap-1"><Sparkles className="h-3 w-3" /> Big Tech Ready</Badge><h2 className="font-semibold">DSA, System Design & Interview Prep</h2></div>
            <span className="text-sm tabular-nums text-muted-foreground">{big.done}/{big.total} · {big.pct}%</span>
          </div>
          <Progress value={big.pct} className="mt-2 h-2" />
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {bigTech.sections.map((s) => (
            <div key={s.id} className="rounded-lg border p-3">
              <p className="mb-2 font-medium">{s.title}</p>
              {s.tasks.map((t) => <TaskItem key={t.id} id={t.id} label={t.label} />)}
            </div>
          ))}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">Tracked task labels: {firstJob.tasks.slice(0, 3).map((t) => findTaskLabel(t.id)).join(", ")}…</p>
    </div>
  );
}