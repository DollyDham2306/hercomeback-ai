export const REPORT_SECTIONS = [
  { id: "summary", label: "Resume summary" },
  { id: "transferable", label: "Transferable skills" },
  { id: "mapping", label: "Competency mapping" },
  { id: "courses", label: "Free courses" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Portfolio projects" },
  { id: "improvements", label: "Resume improvements" },
  { id: "roadmap", label: "30/60/90 roadmap" },
  { id: "linkedin", label: "LinkedIn optimisation" },
  { id: "interview", label: "Interview preparation" },
] as const;

export function ReportNav() {
  return (
    <>
      {/* Mobile: horizontal chips */}
      <nav aria-label="Report sections" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
        {REPORT_SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
            {s.label}
          </a>
        ))}
      </nav>
      {/* Desktop: sticky sidebar */}
      <nav aria-label="Report sections" className="sticky top-24 hidden lg:block">
        <p className="eyebrow mb-3 px-3 text-muted-foreground">Report</p>
        <ul className="space-y-0.5">
          {REPORT_SECTIONS.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <span className="w-4 text-xs tabular-nums text-muted-foreground/70">{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
