import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { FormattingReport } from "../../src/types.js";

/**
 * Resume Formatting Agent
 * Responsibilities:
 * Analyze formatting:
 * - Font consistency
 * - Bullet point usage
 * - White spacing
 * - Section ordering
 * - Paragraph length
 * - Visual readability
 * Suggest formatting improvements.
 */
export async function analyzeFormatting(resumeText: string): Promise<FormattingReport> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Document Typographer and Resume Layout Consultant.
Review the following resume's textual layout, line breaks, section progression, and general text density.
Heuristically evaluate formatting and visual appeal:
- Font consistency (how standard headings and body look)
- Bullet point usage (are list items concise, consistent?)
- White spacing (is there breathing room or text wall?)
- Section ordering (is it reverse chronological, clear?)
- Paragraph length (are bullet items/paragraphs too long?)
- Visual readability

Rate the general layout quality (0 to 100) and provide a list of specific layout issues and visual optimization tips.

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
            description: "A formatting/readability score from 0 to 100.",
          },
          issues: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of 3-4 visual layout or structural consistency issues detected from the raw resume.",
          },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of actionable layout, font, spacing, and styling tips to make the resume stand out visually.",
          },
        },
        required: ["score", "issues", "suggestions"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as FormattingReport;
}
