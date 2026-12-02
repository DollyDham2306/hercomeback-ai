
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { generateCareerAnalysisCore } from "./analysis-core";
import type { ComebackReport } from "./types";

const AnalysisInput = z.object({
  resumeText: z.string().trim().min(150).max(20000),
  targetRole: z.string().trim().min(2).max(100),
  industry: z.string().trim().max(80).optional(),
});

export const generateCareerAnalysis = createServerFn({
  method: "POST",
})
  .validator(AnalysisInput)
  .handler(async ({ data }): Promise<ComebackReport> => {
    return generateCareerAnalysisCore(data);
  });
