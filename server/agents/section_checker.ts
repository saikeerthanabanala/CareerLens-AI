import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { SectionCheck } from "../../src/types.js";

/**
 * Resume Section Checker Agent
 * Responsibilities:
 * Verify whether the resume contains:
 * ✔ Contact Information
 * ✔ Professional Summary
 * ✔ Education
 * ✔ Skills
 * ✔ Experience
 * ✔ Projects
 * ✔ Certifications
 * ✔ Achievements
 * Highlight missing sections.
 */
export async function checkSections(resumeText: string): Promise<SectionCheck> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Resume Quality Auditor.
Review the following resume text and verify whether it contains the following essential sections:
- Contact Information
- Professional Summary
- Education
- Skills
- Experience
- Projects
- Certifications
- Achievements

Note: They might be named slightly differently (e.g., "Professional Summary" could be "Summary" or "About Me", "Experience" could be "Work History"). Use your AI intelligence to map them properly. Identify which sections are present and which sections are missing.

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
          present: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of the target sections that are PRESENT in the resume.",
          },
          missing: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of the target sections that are MISSING or completely absent from the resume.",
          },
        },
        required: ["present", "missing"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as SectionCheck;
}
