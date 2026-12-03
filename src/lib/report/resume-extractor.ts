
import { CanvasFactory } from "pdf-parse/worker";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

const MAX_TEXT_LENGTH = 20000;

export async function extractResumeText(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const fileName = file.name.toLowerCase();

  let extractedText = "";

  if (fileName.endsWith(".pdf")) {
    const parser = new PDFParse({
      data: buffer,
      CanvasFactory,
    });

    try {
      const result = await parser.getText();
      extractedText = result.text;
    } finally {
      await parser.destroy();
    }
  } else if (fileName.endsWith(".docx")) {
    const result = await mammoth.extractRawText({ buffer });
    extractedText = result.value;
  } else {
    throw new Error("Please upload a PDF or DOCX resume.");
  }

  const cleanedText = extractedText.replace(/\s+/g, " ").trim();

  if (cleanedText.length < 150) {
    throw new Error(
      "Not enough text could be extracted. This may be a scanned PDF. Please paste your resume text instead."
    );
  }

  return cleanedText.slice(0, MAX_TEXT_LENGTH);
}
