import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy, Lock, CheckCircle2 } from "lucide-react";
import { phases } from "@/lib/roadmap-data";
import { useProgress } from "@/lib/progress-store";

const stages = {
  junior: {
    title: "Junior Backend Developer",
    unlock: 2,
    blurb: "You've completed Phase 2 and are ready for your first professional backend role.",
    responsibilities: [
      "Ship features under supervision",
      "Write clean, tested code",
      "Participate in code reviews",
      "Learn the team's tech stack deeply",
    ],
    next: 3,
  },
  mid: {
    title: "Mid-Level Backend Developer",
    unlock: 4,
    blurb: "You've completed Phase 4 and can own significant systems end-to-end.",
    responsibilities: [
      "Own services from design to production",
      "Mentor juniors and review PRs",
      "Make architectural trade-offs",
      "Handle production incidents",
    ],
    next: 5,
  },
} as const;

export const Route = createFileRoute("/career/$id")({
  component: Career,
  notFoundComponent: () => <div className="p-6">Stage not found.</div>,
  loader: ({ params }) => {
    const stage = (stages as Record<string, typeof stages.junior | typeof stages.mid>)[params.id];
    if (!stage) throw notFound();
    return { stage };
  },
});

function Career() {
  const { stage } = Route.useLoaderData();
  const { completed } = useProgress();
  const p = phases[stage.unlock];
  const ids = p.sections.flatMap((s) => s.tasks.map((t) => t.id));
  const done = ids.filter((id) => completed[id]).length;
  const pct = Math.round((done / ids.length) * 100);
  const unlocked = pct === 100;
  const nextPhase = phases[stage.next];

  return (
    <div className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
      <div className="relative overflow-hidden rounded-2xl border p-6" style={{ background: "var(--gradient-mesh)" }}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="gap-1"><Trophy className="h-3 w-3" /> Career Milestone</Badge>
          {unlocked ? (
            <Badge className="gap-1 bg-success text-success-foreground"><CheckCircle2 className="h-3 w-3" /> Unlocked</Badge>
          ) : (
            <Badge variant="secondary" className="gap-1"><Lock className="h-3 w-3" /> Locked</Badge>
          )}
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{stage.title}</h1>
        <p className="mt-2 text-muted-foreground">{stage.blurb}</p>
        <div className="mt-4 flex items-center gap-3">
          <Progress value={pct} className="h-2 flex-1 max-w-md" />
          <span className="text-sm tabular-nums text-muted-foreground">{done}/{ids.length} · {pct}%</span>
        </div>
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold">What this level looks like</h2></CardHeader>
        <CardContent>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {stage.responsibilities.map((r: string) => (
              <li key={r} className="flex items-start gap-2 rounded-md border p-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" /> {r}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link to="/phase/$id" params={{ id: p.slug }}>
          <Card className="h-full transition hover:border-primary/40">
            <CardContent className="p-4">
              <p className="text-xs uppercase text-muted-foreground">Unlock condition</p>
              <p className="mt-1 font-semibold">Complete {p.title}</p>
              <Button variant="ghost" size="sm" className="mt-2 gap-1 p-0">Open phase <ArrowRight className="h-3.5 w-3.5" /></Button>
            </CardContent>
          </Card>
        </Link>
        {nextPhase && (
          <Link to="/phase/$id" params={{ id: nextPhase.slug }}>
            <Card className="h-full transition hover:border-primary/40">
              <CardContent className="p-4">
                <p className="text-xs uppercase text-muted-foreground">Next up</p>
                <p className="mt-1 font-semibold">{nextPhase.title}</p>
                <Button variant="ghost" size="sm" className="mt-2 gap-1 p-0">Continue <ArrowRight className="h-3.5 w-3.5" /></Button>
              </CardContent>
            </Card>
          </Link>
        )}
      </div>
    </div>
  );
}