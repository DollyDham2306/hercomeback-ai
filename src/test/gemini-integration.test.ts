
import { describe, it, expect } from "vitest";
import { GoogleGenAI } from "@google/genai";
import { loadEnv } from "vite";
import { z } from "zod";

const localEnv = loadEnv("development", process.cwd(), "");

const GeminiResponseSchema = z.object({
  candidateName: z.string(),
  summary: z.object({
    headline: z.string(),
    yearsExperience: z.string(),
    careerBreak: z.string(),
    previousRoles: z.array(
      z.object({
        title: z.string(),
        organisation: z.string(),
        period: z.string(),
      }),
    ),
    education: z.array(z.string()),
    overview: z.string(),
  }),
});

describe("Gemini live integration", () => {
  it("generates a structured career analysis from fictional resume data", async () => {
    const apiKey =
  process.env["HERCOMEBACK_GEMINI_API_KEY"] ||
  localEnv["HERCOMEBACK_GEMINI_API_KEY"]

    if (!apiKey) {
      throw new Error(
        "HERCOMEBACK_GEMINI_API_KEY is not available.",
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
Analyse this fictional resume for a project manager role.

Fictional resume:
Alex Morgan
Project Coordinator, ABC Technology, 2020–2024.
Coordinated project schedules, stakeholder meetings,
project documentation and delivery tracking.
Bachelor of Business Administration, 2019.

Return only JSON with this structure:
{
  "candidateName": "",
  "summary": {
    "headline": "",
    "yearsExperience": "",
    "careerBreak": "",
    "previousRoles": [
  {
    "title": "",
    "organisation": "",
    "period": ""
  }
],
"education": [],
    "overview": ""
  }
}

Do not invent qualifications, employers or experience.
If a career break is not established, say "Not established".
`,
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });

    expect(response.text).toBeTruthy();

    const parsed = JSON.parse(response.text!);
    const report = GeminiResponseSchema.parse(parsed);

    expect(report.candidateName).toBeTruthy();
    expect(report.summary.headline).toBeTruthy();
    expect(report.summary.previousRoles.length).toBeGreaterThan(0);
    expect(report.summary.careerBreak).toMatch(/not established/i);
  }, 60000);
});
