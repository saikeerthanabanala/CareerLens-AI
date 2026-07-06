import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { ActionPlan } from "../../src/types.js";

/**
 * Action Plan Agent
 * Responsibilities:
 * - Generate a prioritized improvement checklist.
 * - Categorize into HIGH PRIORITY, MEDIUM PRIORITY, LOW PRIORITY.
 */
export async function generateActionPlan(
  resumeText: string,
  targetRole: string,
  atsScore: number,
  grammarScore: number,
  formattingScore: number,
  jobMatchScore: number
): Promise<ActionPlan> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Career Development Strategist and Executive Coach.
Based on the candidate's resume and their scores, design a highly actionable, personalized, and prioritized Action Plan to improve the resume for a "${targetRole}" role.

Scores:
- ATS Score: ${atsScore}/100
- Grammar Score: ${grammarScore}/100
- Formatting Score: ${formattingScore}/100
- Job Match Score: ${jobMatchScore}/100

Resume Text:
${resumeText}

Provide a list of improvements divided into:
- HIGH PRIORITY: Most critical elements affecting parsing, key achievements, or severe spelling/grammar issues.
- MEDIUM PRIORITY: Enhancing skills, adding certifications, improving layout readability.
- LOW PRIORITY: Minor polish, volunteer experience, visual tweaks.`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          highPriority: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 2-3 highest-priority, high-impact fixes that must be done immediately.",
          },
          mediumPriority: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 2-3 medium-priority improvements to enhance overall quality.",
          },
          lowPriority: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 2-3 low-priority minor adjustments or additions to stand out further.",
          },
        },
        required: ["highPriority", "mediumPriority", "lowPriority"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as ActionPlan;
}
