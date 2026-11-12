import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface ReportSectionProps {
  id: string;
  icon: LucideIcon;
  title: string;
  description?: string;
  children: ReactNode;
}

export function ReportSection({ id, icon: Icon, title, description, children }: ReportSectionProps) {
  return (
    <section id={id} className="rounded-[1.5rem] border border-border bg-card p-5 shadow-soft sm:p-7">
      <header className="mb-5 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <Icon className="size-5" />
        </span>
        <div>
          <h2 className="text-xl font-medium sm:text-2xl">{title}</h2>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}
