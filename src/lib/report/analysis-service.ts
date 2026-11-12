import type { ComebackReport } from "./types";
import { sampleReport } from "./sample-report";

/**
 * Single entry point for getting a report. Phase 1: AI analysis is NOT
 * connected, so this always returns the clearly-labelled demonstration report.
 *
 * Phase 2: replace the body with a call to a server function that extracts the
 * resume text, calls the AI model server-side (keys never reach the browser),
 * and returns a ComebackReport with isDemo: false.
 */
export const AI_ANALYSIS_ENABLED = false;

export function getReport(): ComebackReport {
  return sampleReport;
}
