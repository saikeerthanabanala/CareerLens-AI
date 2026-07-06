import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { AchievementReport } from "../../src/types.js";

/**
 * Achievement Enhancement Agent
 * Responsibilities:
 * - Convert weak bullet points into measurable achievements.
 * - Example:
 *   Before: Worked on a website.
 *   After: Developed a responsive website that improved user engagement by 30%.
 */
export async function enhanceAchievements(resumeText: string): Promise<AchievementReport> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Career Coach specialized in the STAR and Google XYZ formulas (Accomplished [X] as measured by [Y], by doing [Z]).
Scan the following resume text. Find up to 3 descriptive, passive, or weak bullet points (e.g., "Responsible for writing code", "Helped with marketing", "Worked on a website").
Convert them into highly impactful, results-oriented, and measurable achievement statements.
Provide the original text, the enhanced version (incorporating active verbs and estimated realistic metrics/KPIs), and an explanation of why the change is powerful.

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
          enhancements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING, description: "The weak or flat bullet point found in the resume." },
                enhanced: { type: Type.STRING, description: "The rewritten metric-driven, action-oriented achievement statement." },
                explanation: { type: Type.STRING, description: "Explanation of the formula used and why this sounds 10x better to recruiters." },
              },
              required: ["original", "enhanced", "explanation"],
            },
            description: "A list of 3 weak statements converted into high-impact accomplishments.",
          },
        },
        required: ["enhancements"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as AchievementReport;
}
