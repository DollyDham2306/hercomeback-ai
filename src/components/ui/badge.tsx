import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground",
        evidence: "border-transparent bg-teal-soft text-accent-foreground",
        inference: "border-dashed border-primary/50 bg-primary-soft/60 text-primary",
        demonstrated: "border-transparent bg-demonstrated-soft text-demonstrated",
        transferable: "border-transparent bg-transferable-soft text-transferable",
        validate: "border-transparent bg-validate-soft text-validate",
        gap: "border-transparent bg-gap-soft text-gap",
        outdated: "border-transparent bg-outdated-soft text-outdated",
        free: "border-transparent bg-demonstrated-soft text-demonstrated",
        paid: "border-validate/40 bg-validate-soft text-validate",
        demo: "border-validate/40 bg-validate-soft text-validate uppercase tracking-wider",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
