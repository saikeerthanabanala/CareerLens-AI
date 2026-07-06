import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { GrammarReport } from "../../src/types.js";

/**
 * Grammar & Writing Agent
 * Responsibilities:
 * - Detect grammar mistakes.
 * - Detect spelling mistakes.
 * - Improve professional tone.
 * - Improve sentence structure.
 * - Rewrite awkward sentences.
 */
export async function checkGrammar(resumeText: string): Promise<GrammarReport> {
  const ai = getGeminiClient();

  const prompt = `You are an expert Proofreader, Copywriter, and Editor.
Scan the following resume text for grammar mistakes, spelling mistakes, awkward phrasing, and tone improvements.
Highlight specific errors (up to 4-5 key corrections) and suggest rewrites.
Provide tone feedback and evaluate a general writing quality score (0 to 100).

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
          mistakes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING, description: "The sentence or phrase containing the error or awkward structure." },
                corrected: { type: Type.STRING, description: "Your suggested corrected or improved rewrite." },
                explanation: { type: Type.STRING, description: "Brief explanation of the correction or tone upgrade." },
              },
              required: ["original", "corrected", "explanation"],
            },
            description: "Up to 5 representative grammar, spelling, or styling mistakes found.",
          },
          toneFeedback: {
            type: Type.STRING,
            description: "Overall feedback on the professional tone, word choice (e.g., active verbs vs passive), and writing maturity.",
          },
          generalGrammarScore: {
            type: Type.INTEGER,
            description: "A score from 0 to 100 reflecting the grammatical integrity and general clarity of the writing.",
          },
        },
        required: ["mistakes", "toneFeedback", "generalGrammarScore"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as GrammarReport;
}
