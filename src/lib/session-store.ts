/**
 * Phase 1 keeps the visitor's submission in this browser tab only
 * (sessionStorage). Nothing is sent to a server and no resume file is kept —
 * only the role, optional industry and the file name for display.
 */
const KEY = "hercomeback:submission";

export interface StoredSubmission {
  targetRole: string;
  industry?: string | undefined;
  resumeSource: "upload" | "paste";
  fileName?: string | undefined;
  submittedAt: string;
}

export function saveSubmission(s: StoredSubmission) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(KEY, JSON.stringify(s));
}

export function readSubmission(): StoredSubmission | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredSubmission) : null;
  } catch {
    return null;
  }
}

export function deleteAllLocalData() {
  if (typeof window === "undefined") return;
  Object.keys(window.sessionStorage)
    .filter((k) => k.startsWith("hercomeback:"))
    .forEach((k) => window.sessionStorage.removeItem(k));
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith("hercomeback:"))
    .forEach((k) => window.localStorage.removeItem(k));
}
