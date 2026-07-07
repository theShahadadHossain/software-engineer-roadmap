import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, CircleCheck, Lock, Sparkles } from "lucide-react";
import { TaskItem } from "./TaskItem";
import { useCompletion, useProgress } from "@/lib/progress-store";
import type { Phase } from "@/lib/roadmap-data";
import { phases } from "@/lib/roadmap-data";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function PhaseCard({ phase, defaultOpen = true }: { phase: Phase; defaultOpen?: boolean }) {
  const allIds = phase.sections.flatMap((s) => s.tasks.map((t) => t.id));
  const { pct, done, total } = useCompletion(allIds);
  const [open, setOpen] = useState(defaultOpen);
  const { completed } = useProgress();

  const prev = phases.find((p) => p.order === phase.order - 1);
  let locked = false;
  if (prev) {
    const prevIds = prev.sections.flatMap((s) => s.tasks.map((t) => t.id));
    const prevPct = prevIds.length ? prevIds.filter((id) => completed[id]).length / prevIds.length : 1;
    locked = prevPct < 0.5;
  }

  return (
    <Card className={cn("relative overflow-hidden border-border/60", locked && "opacity-80")}>
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: "var(--gradient-mesh)" }} />
      <CardHeader className="relative">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 sm:gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-2xl shadow-[var(--shadow-elegant)]">
            <span>{phase.emoji}</span>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-lg font-semibold">{phase.title}</h3>
              <Badge variant="outline">{phase.timeframe}</Badge>
              {phase.milestone && (
                <Badge className="gap-1"><Sparkles className="h-3 w-3" /> {phase.milestone}</Badge>
              )}
              {locked && <Badge variant="secondary" className="gap-1"><Lock className="h-3 w-3" /> Unlock previous phase</Badge>}
              {pct === 100 && <Badge className="gap-1 bg-success text-success-foreground"><CircleCheck className="h-3 w-3" /> Complete</Badge>}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{phase.subtitle}</p>
            <p className="mt-1 text-sm">{phase.goal}</p>
            <div className="mt-3 flex items-center gap-3">
              <Progress value={pct} className="h-2 flex-1" />
              <span className="text-xs tabular-nums text-muted-foreground">{done}/{total} · {pct}%</span>
            </div>
          </div>
          <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleTrigger asChild>
              <button
                aria-label="Toggle"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md border bg-background/60 hover:bg-accent"
              >
                <ChevronDown className={cn("h-4 w-4 transition", open && "rotate-180")} />
              </button>
            </CollapsibleTrigger>
          </Collapsible>
        </div>
      </CardHeader>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleContent>
          <CardContent className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {phase.sections.map((s) => {
              const sIds = s.tasks.map((t) => t.id);
              const sDone = sIds.filter((id) => completed[id]).length;
              const sPct = sIds.length ? Math.round((sDone / sIds.length) * 100) : 0;
              return (
                <div key={s.id} className="rounded-lg border bg-card/60 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">{s.title}</p>
                    <span className="text-xs tabular-nums text-muted-foreground">{sDone}/{sIds.length}</span>
                  </div>
                  <Progress value={sPct} className="mb-2 h-1.5" />
                  <div className="space-y-0.5">
                    {s.tasks.map((t) => <TaskItem key={t.id} id={t.id} label={t.label} />)}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}