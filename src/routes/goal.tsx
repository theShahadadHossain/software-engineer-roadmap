import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowDown, Trophy, Sparkles } from "lucide-react";
import { phases, careerStages, allTaskIds } from "@/lib/roadmap-data";
import { useProgress } from "@/lib/progress-store";

export const Route = createFileRoute("/goal")({ component: Goal });

function Goal() {
  const { completed } = useProgress();
  const done = allTaskIds.filter((id) => completed[id]).length;
  const overall = Math.round((done / allTaskIds.length) * 100);

  const roadmap: { kind: "phase" | "stage"; label: string; sub?: string; slug?: string; pct?: number; milestone?: boolean }[] = [];
  roadmap.push({ kind: "stage", label: "Student", sub: "Starting point" });
  for (const p of phases) {
    const ids = p.sections.flatMap((s) => s.tasks.map((t) => t.id));
    const d = ids.filter((id) => completed[id]).length;
    const pct = ids.length ? Math.round((d / ids.length) * 100) : 0;
    roadmap.push({ kind: "phase", label: p.title, sub: p.subtitle, slug: p.slug, pct, milestone: !!p.milestone });
    const stage = careerStages.find((s) => s.unlockPhase === p.order);
    if (stage) roadmap.push({ kind: "stage", label: stage.label });
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
      <header className="rounded-2xl border p-6" style={{ background: "var(--gradient-mesh)" }}>
        <Badge variant="outline" className="gap-1"><Sparkles className="h-3 w-3" /> Career Goal</Badge>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">From Student to Big Tech Backend Engineer</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">A 3–4 year career operating system covering every phase, skill, and milestone. Currently {overall}% complete.</p>
        <div className="mt-4"><Progress value={overall} className="h-2" /></div>
      </header>

      <div className="space-y-3">
        {roadmap.map((r, i) => (
          <div key={i}>
            {r.kind === "stage" ? (
              <Card className="border-primary/40 bg-[image:var(--gradient-primary)] text-primary-foreground">
                <CardContent className="flex items-center gap-3 p-4">
                  <Trophy className="h-5 w-5" />
                  <div className="min-w-0">
                    <p className="font-semibold">{r.label}</p>
                    {r.sub && <p className="text-xs opacity-80">{r.sub}</p>}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Link to="/phase/$id" params={{ id: r.slug! }}>
                <Card className="transition hover:border-primary/40 hover:shadow-[var(--shadow-soft)]">
                  <CardHeader className="pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{r.label}</p>
                      {r.milestone && <Badge className="gap-1"><Sparkles className="h-3 w-3" /> Milestone</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{r.sub}</p>
                  </CardHeader>
                  <CardContent className="flex items-center gap-3 pt-0">
                    <Progress value={r.pct} className="h-2 flex-1" />
                    <span className="text-xs tabular-nums text-muted-foreground">{r.pct}%</span>
                  </CardContent>
                </Card>
              </Link>
            )}
            {i < roadmap.length - 1 && (
              <div className="flex justify-center py-1 text-muted-foreground"><ArrowDown className="h-4 w-4" /></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}