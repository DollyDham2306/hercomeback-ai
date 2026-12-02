import type { ComebackReport } from "./types";
import { sampleReport } from "./sample-report";
import { readReport } from "./report-store";

export const AI_ANALYSIS_ENABLED = true;

export function getReport(): ComebackReport {
  return readReport() ?? sampleReport;
}