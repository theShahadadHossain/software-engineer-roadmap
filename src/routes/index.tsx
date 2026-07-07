import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  LayoutDashboard,
  ListChecks,
  Rocket,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { useProgress } from "@/lib/progress-store";
import { allTaskIds, careerStages, phases, skills, findTaskLabel } from "@/lib/roadmap-data";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { completed, streak, activity, weeklyGoal, setWeeklyGoal, startDate } = useProgress();
  const doneCount = allTaskIds.filter((id) => completed[id]).length;
  const totalCount = allTaskIds.length;
  const overall = Math.round((doneCount / totalCount) * 100);

  const currentPhase =
    phases.find((p) => {
      const ids = p.sections.flatMap((s) => s.tasks.map((t) => t.id));
      const done = ids.filter((id) => completed[id]).length;
      return done < ids.length;
    }) ?? phases[phases.length - 1];

  const currentStage =
    [...careerStages].reverse().find((s) => {
      if (s.unlockPhase < 0) return true;
      const p = phases[s.unlockPhase];
      if (!p) return false;
      const ids = p.sections.flatMap((s) => s.tasks.map((t) => t.id));
      return ids.every((id) => completed[id]);
    }) ?? careerStages[0];

  const nextTask = (() => {
    for (const p of phases)
      for (const s of p.sections) for (const t of s.tasks) if (!completed[t.id]) return { t, s, p };
    return null;
  })();

  const remainingHours = (totalCount - doneCount) * 4; // ~4h per task estimate
  const eta = new Date(Date.now() + (remainingHours / (weeklyGoal * 4)) * 7 * 86400000);
  const daysActive = Math.max(
    1,
    Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000),
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-2xl border p-6 sm:p-8"
        style={{ background: "var(--gradient-mesh)" }}
      >
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="min-w-0">
            <Badge variant="outline" className="gap-1">
              <Zap className="h-3 w-3" /> Career Level · {currentStage.label}
            </Badge>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back. You're{" "}
              <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-gray-500">
                {overall}%
              </span>{" "}
              of the way to Big Tech.
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Currently in <span className="font-medium text-foreground">{currentPhase.title}</span>
              . Keep the streak alive and complete your next task to move up the ladder.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link to="/phase/$id" params={{ id: currentPhase.slug }}>
                <Button className="gap-2">
                  <Rocket className="h-4 w-4" /> Continue {currentPhase.title.split("—")[0].trim()}
                </Button>
              </Link>
              {nextTask && (
                <Link to="/phase/$id" params={{ id: nextTask.p.slug }}>
                  <Button variant="outline" className="gap-2">
                    <ListChecks className="h-4 w-4" /> Next: {nextTask.t.label}
                  </Button>
                </Link>
              )}
            </div>
          </div>
          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center lg:h-48 lg:w-48">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" strokeWidth="10" className="fill-none stroke-muted" />
              <circle
                cx="60"
                cy="60"
                r="52"
                strokeWidth="10"
                strokeLinecap="round"
                className="fill-none stroke-primary transition-all"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - overall / 100)}`}
              />
            </svg>
            <div className="absolute text-center">
              <p className="text-4xl font-bold tabular-nums">{overall}%</p>
              <p className="text-xs text-muted-foreground">career progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Completed Tasks"
          value={doneCount}
          hint={`of ${totalCount} total`}
          icon={CheckCircle2}
          accent
        />
        <StatCard
          label="Learning Streak"
          value={`${streak}d`}
          hint="Come back daily"
          icon={Flame}
        />
        <StatCard label="Days Active" value={daysActive} hint="Since joining" icon={CalendarDays} />
        <StatCard
          label="Estimated Time Left"
          value={`${Math.max(0, remainingHours)}h`}
          hint={`ETA ${eta.toLocaleDateString()}`}
          icon={Clock}
        />
      </section>

      {/* Weekly / Monthly goals */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">This Phase</p>
              <h3 className="text-lg font-semibold">{currentPhase.title}</h3>
            </div>
            <Link to="/phase/$id" params={{ id: currentPhase.slug }}>
              <Button variant="ghost" size="sm" className="gap-1">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentPhase.sections.map((s) => {
              const ids = s.tasks.map((t) => t.id);
              const d = ids.filter((id) => completed[id]).length;
              const p = ids.length ? Math.round((d / ids.length) * 100) : 0;
              return (
                <div key={s.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span>{s.title}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {d}/{ids.length}
                    </span>
                  </div>
                  <Progress value={p} className="h-1.5" />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Weekly Goal</h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-bold tabular-nums">
              {weeklyGoal}{" "}
              <span className="text-sm font-normal text-muted-foreground">tasks / week</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[5, 10, 15, 20, 30].map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant={weeklyGoal === n ? "default" : "outline"}
                  onClick={() => setWeeklyGoal(n)}
                >
                  {n}
                </Button>
              ))}
            </div>
            <div className="rounded-md border bg-muted/30 p-3 text-xs text-muted-foreground">
              At <span className="font-medium text-foreground">{weeklyGoal}/wk</span>, you'll hit
              Big Tech in{" "}
              <span className="font-medium text-foreground">
                ~{Math.ceil((totalCount - doneCount) / weeklyGoal / 4)} months
              </span>
              .
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Skills */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold">Skill Levels</h2>
            <p className="text-sm text-muted-foreground">Progress across every discipline.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => {
            const done = s.taskIds.filter((id) => completed[id]).length;
            const total = Math.max(1, s.taskIds.length);
            const p = Math.round((done / total) * 100);
            const level =
              p === 0
                ? "Novice"
                : p < 25
                  ? "Beginner"
                  : p < 60
                    ? "Intermediate"
                    : p < 90
                      ? "Advanced"
                      : "Expert";
            return (
              <Card key={s.id}>
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="font-medium">{s.name}</p>
                    <Badge variant="outline">{level}</Badge>
                  </div>
                  <Progress value={p} className="h-2" />
                  <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
                    <span>
                      {done}/{s.taskIds.length} tasks
                    </span>
                    <span className="tabular-nums">{p}%</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Roadmap + Activity */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Career Roadmap</h3>
            </div>
          </CardHeader>
          <CardContent>
            <ol className="relative space-y-3 border-l pl-6">
              {phases.map((p) => {
                const ids = p.sections.flatMap((s) => s.tasks.map((t) => t.id));
                const d = ids.filter((id) => completed[id]).length;
                const pct = ids.length ? Math.round((d / ids.length) * 100) : 0;
                return (
                  <li key={p.id} className="relative">
                    <span
                      className={`absolute -left-[29px] top-1.5 grid h-5 w-5 place-items-center rounded-full border-2 border-background ${pct === 100 ? "bg-success" : pct > 0 ? "bg-primary" : "bg-muted"}`}
                    >
                      {pct === 100 && <CheckCircle2 className="h-3 w-3 text-success-foreground" />}
                    </span>
                    <Link
                      to="/phase/$id"
                      params={{ id: p.slug }}
                      className="flex items-center justify-between rounded-md border p-3 transition hover:bg-accent/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {p.emoji} {p.title}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {p.subtitle} · {p.timeframe}
                        </p>
                      </div>
                      <div className="ml-3 flex items-center gap-2">
                        <Progress value={pct} className="hidden h-1.5 w-24 sm:block" />
                        <span className="text-xs tabular-nums text-muted-foreground">{pct}%</span>
                      </div>
                    </Link>
                    {p.milestone && (
                      <div className="ml-3 mt-1 flex items-center gap-1 text-xs text-primary">
                        <Trophy className="h-3 w-3" /> {p.milestone}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Recent Activity</h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {activity.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Complete your first task to see activity here.
              </p>
            )}
            {activity.slice(0, 10).map((a) => (
              <div key={a.ts} className="flex items-start gap-2 rounded-md border p-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{findTaskLabel(a.id)}</p>
                  <p className="text-xs text-muted-foreground">{new Date(a.ts).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Milestones */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <Award className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Milestones</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {careerStages.map((s) => {
            const unlocked =
              s.unlockPhase < 0 ||
              (() => {
                const p = phases[s.unlockPhase];
                const ids = p.sections.flatMap((sec) => sec.tasks.map((t) => t.id));
                return ids.every((id) => completed[id]);
              })();
            return (
              <Card key={s.id} className={unlocked ? "border-primary/50" : "opacity-70"}>
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant={unlocked ? "default" : "secondary"}>
                      {unlocked ? "Unlocked" : "Locked"}
                    </Badge>
                    {unlocked && <Trophy className="h-4 w-4 text-warning" />}
                  </div>
                  <p className="font-medium">{s.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {s.unlockPhase < 0
                      ? "Starting point"
                      : `Complete ${phases[s.unlockPhase]?.title}`}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border p-6" style={{ background: "var(--gradient-mesh)" }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Recommended next</p>
              <p className="text-sm text-muted-foreground">
                {nextTask
                  ? `${nextTask.t.label} — ${nextTask.p.title}`
                  : "You've completed everything. Legend."}
              </p>
            </div>
          </div>
          {nextTask && (
            <Link to="/phase/$id" params={{ id: nextTask.p.slug }}>
              <Button className="gap-2">
                Open phase <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
