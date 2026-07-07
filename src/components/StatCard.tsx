import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label, value, hint, icon: Icon, accent,
}: { label: string; value: string | number; hint?: string; icon: LucideIcon; accent?: boolean }) {
  return (
    <Card className={cn("relative overflow-hidden", accent && "border-primary/40")}>
      {accent && <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "var(--gradient-mesh)" }} />}
      <CardContent className="relative flex items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
          {hint && <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>}
        </div>
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}