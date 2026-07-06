import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { AtsScoring } from "../../src/types.js";

/**
 * ATS Scoring Agent
 * Responsibilities:
 * - Estimate an ATS compatibility score (0–100) using AI-based heuristics.
 * - Explain why points were deducted.
 * - Suggest ATS improvements.
 */
export async function scoreAts(resumeText: string, targetRole: string): Promise<AtsScoring> {
  const ai = getGeminiClient();

  const prompt = `You are an expert ATS (Applicant Tracking System) Specialist.
Analyze the following resume and estimate its compatibility score (0 to 100) specifically for the target role: "${targetRole}".
Provide details on potential parsing barriers, formatting, or keyword missing issues that caused deductions.
Provide specific, actionable tips to improve ATS compatibility.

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
          score: {
            type: Type.INTEGER,
            description: "An estimated score from 0 to 100 indicating how well the resume would parse and score in a standard ATS.",
          },
          reasonsDeducted: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of reasons why points were deducted (e.g., missing essential headings, complex tables, lack of key metrics).",
          },
          improvements: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Actionable improvement tips to make the resume pass ATS parsers flawlessly.",
          },
        },
        required: ["score", "reasonsDeducted", "improvements"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as AtsScoring;
}
