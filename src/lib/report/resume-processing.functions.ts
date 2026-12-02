
import { del, get } from "@vercel/blob";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { generateCareerAnalysisCore } from "./analysis-core";
import { extractResumeText } from "./resume-extractor";
import { verifyResumeUploadRef } from "./upload-ref";
import type { ComebackReport } from "./types";

const ProcessResumeInput = z.object({
  uploadRef: z.string().min(1).max(2048),
  targetRole: z.string().trim().min(2).max(100),
  industry: z.string().trim().max(80).optional(),
});

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const CONTENT_TYPES = {
  pdf: "application/pdf",
  docx:
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;

export const processUploadedResume = createServerFn({
  method: "POST",
})
  .validator(ProcessResumeInput)
  .handler(async ({ data }): Promise<ComebackReport> => {
   const token = process.env["HERCOMEBACK_BLOB_READ_WRITE_TOKEN"];

    if (!token) {
      throw new Error("Resume processing is not configured.");
    }

    const pathname = verifyResumeUploadRef(data.uploadRef);

    try {
      const extension = pathname.endsWith(".pdf") ? "pdf" : "docx";
      const expectedContentType = CONTENT_TYPES[extension];

      const storedFile = await get(pathname, {
        access: "private",
        token,
      });

      if (!storedFile || storedFile.statusCode !== 200 || !storedFile.stream) {
        throw new Error("The uploaded resume could not be retrieved.");
      }

      if (
        storedFile.blob.size <= 0 ||
        storedFile.blob.size > MAX_FILE_SIZE ||
        storedFile.blob.contentType !== expectedContentType
      ) {
        throw new Error("The uploaded resume is invalid or exceeds the file limit.");
      }

      const fileBytes = await new Response(storedFile.stream).arrayBuffer();

      if (fileBytes.byteLength > MAX_FILE_SIZE) {
        throw new Error("The uploaded resume exceeds the file limit.");
      }

      const fileName = pathname.split("/").pop()!;

      const file = new File([fileBytes], fileName, {
        type: expectedContentType,
      });

      const resumeText = await extractResumeText(file);

     return await generateCareerAnalysisCore({
  resumeText,
  targetRole: data.targetRole,
  ...(data.industry ? { industry: data.industry } : {}),
});
    } finally {
      try {
        await del(pathname, { token });
      } catch {
        throw new Error(
          "Resume processing could not complete its temporary-file cleanup. Please try again."
        );
      }
    }
  });
