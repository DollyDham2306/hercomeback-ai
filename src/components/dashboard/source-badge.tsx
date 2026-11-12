import { FileCheck2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ClaimSource, CompetencyStatus } from "@/lib/report/types";

export function SourceBadge({ source }: { source: ClaimSource }) {
  return source === "resume" ? (
    <Badge variant="evidence" className="gap-1 font-medium">
      <FileCheck2 className="size-3" /> Resume evidence
    </Badge>
  ) : (
    <Badge variant="inference" className="gap-1 font-medium">
      <Sparkles className="size-3" /> AI inference
    </Badge>
  );
}

export const STATUS_META: Record<CompetencyStatus, { label: string; hint: string }> = {
  demonstrated: { label: "Demonstrated", hint: "Clearly shown in your resume" },
  transferable: { label: "Transferable", hint: "Shown elsewhere, applies to this role" },
  validate: { label: "Needs validation", hint: "Not mentioned — may well exist; confirm it" },
  gap: { label: "Genuine gap", hint: "Needed for the role and not yet shown" },
  outdated: { label: "Outdated", hint: "Shown, but tools have moved on" },
};

export function StatusBadge({ status }: { status: CompetencyStatus }) {
  return <Badge variant={status}>{STATUS_META[status].label}</Badge>;
}
