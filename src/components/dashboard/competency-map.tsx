import { STATUS_META, SourceBadge, StatusBadge } from "./source-badge";
import type { Competency, CompetencyStatus } from "@/lib/report/types";

const ORDER: CompetencyStatus[] = ["demonstrated", "transferable", "validate", "gap", "outdated"];

export function CompetencyMap({ competencies }: { competencies: Competency[] }) {
  const counts = ORDER.map((s) => ({ status: s, count: competencies.filter((c) => c.status === s).length }));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {counts.map(({ status, count }) => (
          <div key={status} className={`rounded-xl bg-${status}-soft p-3`}>
            <p className={`font-display text-2xl text-${status}`}>{count}</p>
            <p className="text-xs font-semibold text-foreground">{STATUS_META[status].label}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{STATUS_META[status].hint}</p>
          </div>
        ))}
      </div>
      {ORDER.map((status) => {
        const items = competencies.filter((c) => c.status === status);
        if (!items.length) return null;
        return (
          <div key={status}>
            <h3 className="mb-2 font-sans text-sm font-bold">{STATUS_META[status].label} skills</h3>
            <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
              {items.map((c) => (
                <li key={c.name} className="flex flex-col gap-2 bg-background/50 p-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-sm text-muted-foreground">{c.note}</p>
                    {c.evidence && <p className="text-xs italic text-accent-foreground">Evidence: {c.evidence}</p>}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <StatusBadge status={c.status} />
                    <SourceBadge source={c.source} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
