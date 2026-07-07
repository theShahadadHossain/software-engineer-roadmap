import { useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Moon, Sun, Search, Flame, Trophy } from "lucide-react";
import { useProgress } from "@/lib/progress-store";
import { phases, topics, projects, allTaskIds, findTaskLabel } from "@/lib/roadmap-data";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function TopBar() {
  const { theme, setTheme, completed, streak } = useProgress();
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const done = allTaskIds.filter((id) => completed[id]).length;
  const pct = Math.round((done / allTaskIds.length) * 100);

  const results = useMemo(() => {
    if (!q.trim()) return [] as { label: string; to: string }[];
    const needle = q.toLowerCase();
    const out: { label: string; to: string }[] = [];
    for (const p of phases) {
      if (p.title.toLowerCase().includes(needle)) out.push({ label: p.title, to: `/phase/${p.slug}` });
      for (const s of p.sections) for (const t of s.tasks) {
        if (t.label.toLowerCase().includes(needle)) out.push({ label: `${t.label} · ${p.title}`, to: `/phase/${p.slug}` });
      }
    }
    for (const t of topics) if (t.title.toLowerCase().includes(needle)) out.push({ label: t.title, to: `/topic/${t.id}` });
    for (const pr of projects) if (pr.name.toLowerCase().includes(needle)) out.push({ label: pr.name, to: `/projects` });
    return out.slice(0, 12);
  }, [q]);

  return (
    <header className="sticky top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-b bg-background/80 px-3 py-2 backdrop-blur sm:gap-4 sm:px-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <div className="hidden text-sm text-muted-foreground sm:block">
          Career OS · <span className="text-foreground">{pct}%</span> complete
        </div>
      </div>
      <div className="relative min-w-0">
        <Popover open={results.length > 0}>
          <PopoverTrigger asChild>
            <div className="relative mx-auto w-full max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search phases, tasks, topics, projects…"
                className="h-9 pl-9"
              />
            </div>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[min(36rem,90vw)] p-1">
            {results.map((r, i) => (
              <button
                key={i}
                onClick={() => { setQ(""); navigate({ to: r.to }); }}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
              >
                <Search className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="truncate">{r.label}</span>
              </button>
            ))}
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="hidden gap-1 sm:inline-flex">
          <Flame className="h-3.5 w-3.5 text-orange-500" /> {streak}d streak
        </Badge>
        <Badge className="hidden gap-1 sm:inline-flex" variant="outline">
          <Trophy className="h-3.5 w-3.5" /> {done}/{allTaskIds.length}
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  );
}

export { findTaskLabel };
export { Link };