import { describe, expect, it } from "vitest";
import { isAcceptedResumeFile, validateAnalysisInput, type AnalysisFormValues } from "@/lib/analysis-input";

const base: AnalysisFormValues = {
  mode: "upload",
  file: { name: "resume.pdf", size: 100_000, type: "application/pdf" },
  pastedText: "",
  targetRole: "Project Coordinator",
  industry: "",
  consent: true,
};

describe("analysis form rules", () => {
  it("accepts PDF and DOCX resumes", () => {
    expect(isAcceptedResumeFile({ name: "cv.pdf", type: "application/pdf" })).toBe(true);
    expect(
      isAcceptedResumeFile({ name: "cv.docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }),
    ).toBe(true);
  });

  it("rejects other file types", () => {
    expect(isAcceptedResumeFile({ name: "cv.png", type: "image/png" })).toBe(false);
    expect(isAcceptedResumeFile({ name: "cv.doc", type: "application/msword" })).toBe(false);
  });

  it("passes with only resume + role (industry optional)", () => {
    expect(validateAnalysisInput(base)).toEqual({});
  });

  it("requires a resume", () => {
    expect(validateAnalysisInput({ ...base, file: null }).resume).toBeDefined();
  });

  it("allows pasted text instead of a file", () => {
    expect(validateAnalysisInput({ ...base, mode: "paste", file: null, pastedText: "x".repeat(200) })).toEqual({});
  });

  it("requires an aspiring role", () => {
    expect(validateAnalysisInput({ ...base, targetRole: "  " }).targetRole).toBeDefined();
  });

  it("requires consent", () => {
    expect(validateAnalysisInput({ ...base, consent: false }).consent).toBeDefined();
  });
});
