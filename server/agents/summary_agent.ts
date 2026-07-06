import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { SummaryReport } from "../../src/types.js";

/**
 * Resume Summary Agent
 * Responsibilities:
 * - Generate a professional resume summary suitable for recruiters.
 * - The summary should be:
 *   - Concise
 *   - ATS friendly
 *   - Highlight strengths
 */
export async function generateSummary(resumeText: string, targetRole: string): Promise<SummaryReport> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Resume Copywriter and Recruiter.
Based on the following resume text, generate a highly compelling, professional, ATS-friendly, and concise summary paragraph (3-4 sentences, about 50-80 words) tailored for a ${targetRole} role.
It should highlight key strengths, years of experience (or academic background if fresh), core tech stack/skills, and focus on value delivered.

Resume Text:
${resumeText}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "The professionally written, recruiters-ready, ATS-friendly resume summary.",
          },
        },
        required: ["summary"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as SummaryReport;
}
