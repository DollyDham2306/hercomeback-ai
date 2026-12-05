import { describe, expect, it } from "vitest";
import { extractResumeText } from "@/lib/report/resume-extractor";

// Minimal real PDF with a text stream; no PDF generator or graphics dependency.
function pdfFile(text: string): File {
  const lines = text.match(/.{1,60}(?:\s|$)/g) ?? [text];
  const stream = `BT /F1 10 Tf 14 TL 40 750 Td ${lines.map((line) => `(${line.trim()}) Tj T*`).join(" ")} ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let data = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(data.length);
    data += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = data.length;
  data += `xref\n0 6\n0000000000 65535 f \n`;
  data += offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  data += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const bytes = new TextEncoder().encode(data);
  // jsdom's File has no arrayBuffer method, so supply the standard File API.
  const file = new File([bytes], "resume.pdf", { type: "application/pdf" });
  Object.defineProperty(file, "arrayBuffer", { value: async () => bytes.buffer.slice(0) });
  return file;
}

describe("resume PDF extraction", () => {
  it("reads real PDF text without native graphics dependencies", async () => {
    const text = "Career history: coordinated team schedules, prepared weekly reports, managed project documentation and communicated progress to stakeholders. Education: business administration.";
    expect(await extractResumeText(pdfFile(text))).toBe(text);
  });

  it("rejects PDFs without enough readable resume text", async () => {
    await expect(extractResumeText(pdfFile("Short resume"))).rejects.toThrow("Not enough text could be extracted");
  });
});