import type { ComebackReport } from "./types";

const KEY = "hercomeback:report";

export function saveReport(report: ComebackReport): void {
  if (typeof window === "undefined") return;

  window.sessionStorage.setItem(KEY, JSON.stringify(report));
}

export function readReport(): ComebackReport | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ComebackReport) : null;
  } catch {
    return null;
  }
}
