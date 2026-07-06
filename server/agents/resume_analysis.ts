import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { ResumeAnalysis } from "../../src/types.js";

/**
 * Resume Analysis Agent
 * Responsibilities:
 * - Analyze the overall quality of the resume.
 * - Detect strengths.
 * - Detect weaknesses.
 * - Evaluate readability.
 * - Evaluate content quality.
 */
export async function analyzeResume(resumeText: string, targetRole: string): Promise<ResumeAnalysis> {
  const ai = getGeminiClient();

  const prompt = `You are a professional Recruiter and Resume Analyst.
Analyze the overall quality of the following resume, specifically tailored for the target role: "${targetRole}".
Detect strengths, weaknesses, evaluate readability, and evaluate content quality.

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
          strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 3-5 key strengths identified in the resume.",
          },
          weaknesses: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 3-5 areas of weakness or opportunities for improvement.",
          },
          readability: {
            type: Type.STRING,
            description: "A brief, professional evaluation of the resume's readability (e.g., 'Excellent', 'Good', 'Hard to scan').",
          },
          contentQuality: {
            type: Type.STRING,
            description: "An evaluation of the depth, language choice, and persuasiveness of the content.",
          },
        },
        required: ["strengths", "weaknesses", "readability", "contentQuality"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as ResumeAnalysis;
}
