import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { SkillGapAnalysis } from "../../src/types.js";

/**
 * Skill Gap Agent
 * Responsibilities:
 * - Detect Technical Skills.
 * - Detect Soft Skills.
 * - Identify missing skills.
 * - Suggest additional skills based on the target role.
 */
export async function analyzeSkillGap(resumeText: string, targetRole: string): Promise<SkillGapAnalysis> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Career Advisor and Skill Assessment Coach.
Extract all listed skills in the following resume and categorize them into Technical Skills and Soft Skills.
Based on the target role: "${targetRole}", analyze what crucial skills are currently missing from the resume and suggest high-value skills to add to stand out.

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
          technicalSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Technical, hard, or tool-based skills detected in the resume.",
          },
          softSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Soft skills, interpersonal, or conceptual skills detected in the resume.",
          },
          missingSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Crucial skills for the target role that seem to be missing or under-represented in the resume.",
          },
          suggestedSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Suggested high-value certifications, tools, or domain-specific skills to learn or list.",
          },
        },
        required: ["technicalSkills", "softSkills", "missingSkills", "suggestedSkills"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as SkillGapAnalysis;
}
