import { z } from "zod";

/** Resume files we accept. Originals are never uploaded in this phase. */
export const ACCEPTED_RESUME_EXTENSIONS = [".pdf", ".docx"] as const;
export const ACCEPTED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;
export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
export const MIN_PASTED_RESUME_CHARS = 150;
export const MAX_PASTED_RESUME_CHARS = 20000;

export const EXAMPLE_ROLES = [
  "Project Coordinator",
  "UX Researcher",
  "Data Analyst",
  "HR Generalist",
  "Customer Success Manager",
  "Bookkeeper",
];

export function isAcceptedResumeFile(file: { name: string; type?: string }): boolean {
  const name = file.name.toLowerCase();
  const extOk = ACCEPTED_RESUME_EXTENSIONS.some((ext) => name.endsWith(ext));
  const typeOk =
    !file.type || (ACCEPTED_RESUME_MIME_TYPES as readonly string[]).includes(file.type);
  return extOk && typeOk;
}

export type ResumeInputMode = "upload" | "paste";

export interface AnalysisFormValues {
  mode: ResumeInputMode;
  file: { name: string; size: number; type?: string } | null;
  pastedText: string;
  targetRole: string;
  industry: string;
  consent: boolean;
}

const roleSchema = z
  .string()
  .trim()
  .min(2, "Tell us the role you're aiming for.")
  .max(100, "Keep the role under 100 characters.");

const industrySchema = z.string().trim().max(80, "Keep the industry under 80 characters.");

/** Returns a map of field → error message. Empty object means valid. */
export function validateAnalysisInput(v: AnalysisFormValues): Partial<Record<"resume" | "targetRole" | "industry" | "consent", string>> {
  const errors: Partial<Record<"resume" | "targetRole" | "industry" | "consent", string>> = {};

  if (v.mode === "upload") {
    if (!v.file) errors.resume = "Upload your resume (PDF or DOCX) or paste the text instead.";
    else if (!isAcceptedResumeFile(v.file)) errors.resume = "Please upload a PDF or DOCX file.";
    else if (v.file.size > MAX_RESUME_BYTES) errors.resume = "That file is over 5 MB. Try a smaller file or paste the text.";
  } else {
    const len = v.pastedText.trim().length;
    if (len < MIN_PASTED_RESUME_CHARS)
      errors.resume = `Paste a bit more of your resume (at least ${MIN_PASTED_RESUME_CHARS} characters).`;
    else if (len > MAX_PASTED_RESUME_CHARS)
      errors.resume = `That's longer than ${MAX_PASTED_RESUME_CHARS.toLocaleString()} characters — trim it down.`;
  }

  const role = roleSchema.safeParse(v.targetRole);
  if (!role.success) errors.targetRole = role.error.issues[0]?.message ?? "Check the role.";

  const industry = industrySchema.safeParse(v.industry);
  if (!industry.success) errors.industry = industry.error.issues[0]?.message ?? "Check the industry.";

  if (!v.consent) errors.consent = "Please confirm you agree to how your resume is processed.";

  return errors;
}
