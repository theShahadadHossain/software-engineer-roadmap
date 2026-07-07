import { Checkbox } from "@/components/ui/checkbox";
import { Star, StickyNote } from "lucide-react";
import { useState } from "react";
import { useProgress } from "@/lib/progress-store";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TaskItem({ id, label }: { id: string; label: string }) {
  const { completed, toggle, favorites, toggleFav, notes, setNote } = useProgress();
  const [draft, setDraft] = useState(notes[id] ?? "");
  const done = !!completed[id];
  const fav = !!favorites[id];

  return (
    <div className="group flex items-center gap-3 rounded-md px-2 py-1.5 transition hover:bg-accent/40">
      <Checkbox checked={done} onCheckedChange={() => toggle(id, label)} />
      <span className={cn("flex-1 truncate text-sm", done && "text-muted-foreground line-through")}>
        {label}
      </span>
      <button
        onClick={() => toggleFav(id)}
        className={cn("opacity-0 transition group-hover:opacity-100", fav && "opacity-100")}
        aria-label="Favorite"
      >
        <Star className={cn("h-4 w-4", fav ? "fill-warning text-warning" : "text-muted-foreground")} />
      </button>
      <Popover onOpenChange={(o) => !o && setNote(id, draft)}>
        <PopoverTrigger asChild>
          <button className="opacity-0 transition group-hover:opacity-100" aria-label="Notes">
            <StickyNote className={cn("h-4 w-4", notes[id] ? "text-primary" : "text-muted-foreground")} />
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Notes · {label}</p>
          <Textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={5} placeholder="Resources, links, thoughts…" />
          <div className="mt-2 flex justify-end">
            <Button size="sm" onClick={() => setNote(id, draft)}>Save</Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}