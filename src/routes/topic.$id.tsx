import { createFileRoute, notFound } from "@tanstack/react-router";
import { getTopic, findTaskLabel, type TopicCategory } from "@/lib/roadmap-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TaskItem } from "@/components/TaskItem";
import { useCompletion, useProgress } from "@/lib/progress-store";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/topic/$id")({
  component: TopicPage,
  notFoundComponent: () => <div className="p-6">Topic not found.</div>,
  loader: ({ params }) => {
    const topic = getTopic(params.id);
    if (!topic) throw notFound();
    return { topic } as { topic: TopicCategory };
  },
});

function TopicPage() {
  const { topic } = Route.useLoaderData() as { topic: TopicCategory };
  const { pct, done, total } = useCompletion(topic.taskIds);
  const { notes, setNote } = useProgress();
  const noteKey = `topic:${topic.id}`;

  return (
    <div className="mx-auto max-w-5xl space-y-5 p-4 sm:p-6">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-2xl">{topic.emoji}</div>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">{topic.title}</h1>
          <p className="text-muted-foreground">{topic.description}</p>
          <div className="mt-3 flex items-center gap-3">
            <Progress value={pct} className="h-2 flex-1 max-w-md" />
            <span className="text-sm tabular-nums text-muted-foreground">{done}/{total} · {pct}%</span>
          </div>
        </div>
      </header>

      {topic.taskIds.length > 0 && (
        <Card>
          <CardHeader><h2 className="font-semibold">Roadmap items</h2></CardHeader>
          <CardContent className="space-y-1">
            {topic.taskIds.map((id: string) => <TaskItem key={id} id={id} label={findTaskLabel(id)} />)}
          </CardContent>
        </Card>
      )}

      {topic.extra && topic.extra.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><h2 className="font-semibold">Deeper dives</h2></div>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {topic.extra.map((x: string) => <Badge key={x} variant="secondary">{x}</Badge>)}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><h2 className="font-semibold">Notes & resources</h2></CardHeader>
        <CardContent>
          <Textarea
            defaultValue={notes[noteKey] ?? ""}
            onBlur={(e) => setNote(noteKey, e.target.value)}
            rows={6}
            placeholder="Drop links to courses, articles, videos, and your own notes on this topic…"
          />
        </CardContent>
      </Card>
    </div>
  );
}