import { Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureSectionProps {
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  reverse?: boolean;
}

export function FeatureSection({ id, icon: Icon, eyebrow, title, body, points, reverse }: FeatureSectionProps) {
  return (
    <section id={id} className="container-page">
      <div
        className={cn(
          "grid items-center gap-8 rounded-[2rem] border border-border bg-card p-6 shadow-soft sm:p-10 md:grid-cols-2 md:gap-14",
          reverse && "md:[&>*:first-child]:order-2",
        )}
      >
        <div className="space-y-4">
          <p className="eyebrow inline-flex items-center gap-2 text-teal">
            <Icon className="size-4" /> {eyebrow}
          </p>
          <h2 className="text-2xl font-medium sm:text-3xl">{title}</h2>
          <p className="leading-relaxed text-muted-foreground">{body}</p>
        </div>
        <ul className="space-y-3 rounded-2xl bg-secondary/70 p-6">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm font-medium">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground">
                <Check className="size-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
