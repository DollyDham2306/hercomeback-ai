
import { put } from "@vercel/blob/client";
import { generateResumeUploadToken } from "./upload-token.functions";

const PDF_TYPE = "application/pdf" as const;

const DOCX_TYPE =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document" as const;

export interface ResumeUploadResult {
  uploadRef: string;
}

export async function uploadResume(
  file: File,
): Promise<ResumeUploadResult> {
  const fileName = file.name.toLowerCase();

  let contentType: typeof PDF_TYPE | typeof DOCX_TYPE;

  if (fileName.endsWith(".pdf")) {
    contentType = PDF_TYPE;
  } else if (fileName.endsWith(".docx")) {
    contentType = DOCX_TYPE;
  } else {
    throw new Error("Please upload a PDF or DOCX resume.");
  }

  const { token, pathname, uploadRef } =
    await generateResumeUploadToken({
      data: { contentType },
    });

  await put(pathname, file, {
    access: "private",
    token,
    contentType,
  });

  return { uploadRef };
}
