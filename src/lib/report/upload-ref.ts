
import { createHmac, timingSafeEqual } from "node:crypto";

export function verifyResumeUploadRef(uploadRef: string): string {
  const secret = process.env["HERCOMEBACK_BLOB_READ_WRITE_TOKEN"];

  if (!secret) {
    throw new Error("Resume storage is not configured.");
  }

  let decoded: string;

  try {
    decoded = Buffer.from(uploadRef, "base64url").toString("utf8");
  } catch {
    throw new Error("Invalid or expired resume upload reference.");
  }

  const parts = decoded.split(":");

  if (parts.length !== 3) {
    throw new Error("Invalid or expired resume upload reference.");
  }

  const [pathname, expiryText, suppliedSignature] = parts;

  if (
    !pathname ||
    !expiryText ||
    !suppliedSignature ||
    !/^resumes\/[0-9a-f-]{36}\.(pdf|docx)$/.test(pathname)
  ) {
    throw new Error("Invalid or expired resume upload reference.");
  }

  const expiresAt = Number(expiryText);

  if (!Number.isSafeInteger(expiresAt) || Date.now() > expiresAt) {
    throw new Error("Invalid or expired resume upload reference.");
  }

  const payload = `${pathname}:${expiryText}`;

  const expectedSignature = createHmac("sha256", secret)
    .update(payload)
    .digest();

  let actualSignature: Buffer;

  try {
    actualSignature = Buffer.from(suppliedSignature, "base64url");
  } catch {
    throw new Error("Invalid or expired resume upload reference.");
  }

  if (
    actualSignature.length !== expectedSignature.length ||
    !timingSafeEqual(actualSignature, expectedSignature)
  ) {
    throw new Error("Invalid or expired resume upload reference.");
  }

  return pathname;
}
