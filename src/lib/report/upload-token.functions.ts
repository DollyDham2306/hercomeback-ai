
import { createHmac, randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { generateClientTokenFromReadWriteToken } from "@vercel/blob/client";
import { z } from "zod";

const UploadTokenInput = z.object({
  contentType: z.enum([
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]),
});

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const TOKEN_VALIDITY_MS = 5 * 60 * 1000;

export const generateResumeUploadToken = createServerFn({
  method: "POST",
})
  .validator(UploadTokenInput)
  .handler(async ({ data }) => {
    const readWriteToken =
  process.env["HERCOMEBACK_BLOB_READ_WRITE_TOKEN"];

    if (!readWriteToken) {
      throw new Error("Resume upload storage is not configured.");
    }

    const extension =
      data.contentType === "application/pdf" ? "pdf" : "docx";

    const pathname = `resumes/${randomUUID()}.${extension}`;
    const expiresAt = Date.now() + TOKEN_VALIDITY_MS;

    const token = await generateClientTokenFromReadWriteToken({
      token: readWriteToken,
      pathname,
      maximumSizeInBytes: MAX_FILE_SIZE,
      allowedContentTypes: [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ],
      validUntil: expiresAt,
      addRandomSuffix: false,
      allowOverwrite: false,
    });

    const payload = `${pathname}:${expiresAt}`;

    const signature = createHmac("sha256", readWriteToken)
      .update(payload)
      .digest("base64url");

    const uploadRef = Buffer.from(
      `${payload}:${signature}`
    ).toString("base64url");

    return {
      token,
      pathname,
      expiresAt,
      uploadRef,
    };
  });
