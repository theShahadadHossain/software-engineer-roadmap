import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPhase } from "@/lib/roadmap-data";
import { PhaseCard } from "@/components/PhaseCard";

export const Route = createFileRoute("/phase/$id")({
  component: PhasePage,
  notFoundComponent: () => <div className="p-6">Phase not found.</div>,
  loader: ({ params }) => {
    const phase = getPhase(params.id);
    if (!phase) throw notFound();
    return { phase };
  },
});

function PhasePage() {
  const { phase } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Roadmap</p>
        <h1 className="text-2xl font-bold sm:text-3xl">{phase.title}</h1>
        <p className="text-muted-foreground">{phase.timeframe} · {phase.subtitle}</p>
      </div>
      <PhaseCard phase={phase} defaultOpen />
    </div>
  );
}