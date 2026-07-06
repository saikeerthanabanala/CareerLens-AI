import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { JobMatchAnalysis } from "../../src/types.js";

/**
 * Job Match Agent
 * Responsibilities:
 * - Accept a Job Description.
 * - Compare it with the uploaded resume.
 * - Calculate Job Match Percentage.
 * - Highlight:
 *     - Missing keywords
 *     - Missing skills
 *     - Matching skills
 */
export async function matchJobDescription(
  resumeText: string,
  targetRole: string,
  jobDescription?: string
): Promise<JobMatchAnalysis> {
  const ai = getGeminiClient();

  // If no job description is provided, we can infer a typical job description for the target role
  const effectiveJobDesc = jobDescription && jobDescription.trim().length > 10
    ? jobDescription
    : `A typical job description for a standard professional role of a ${targetRole}, emphasizing core requirements, responsibilities, and industry standard skills.`;

  const prompt = `You are an expert Talent Acquisition Specialist.
Compare the following resume against the provided Job Description for the target role: "${targetRole}".
Calculate a professional Job Match Percentage (0 to 100) reflecting how well the candidate matches the requirements.
Identify missing keywords, missing skills, and matching skills.

Job Description:
${effectiveJobDesc}

Candidate Resume:
${resumeText}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          matchPercentage: {
            type: Type.INTEGER,
            description: "The calculated matching percentage (0 to 100) based on requirements, skills, and qualifications alignment.",
          },
          missingKeywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Key terminology, tools, or industry buzzwords found in the job description but not in the resume.",
          },
          missingSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Core technical or professional skills required by the job but missing in the resume.",
          },
          matchingSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Skills and qualifications that align perfectly between the resume and the job requirements.",
          },
        },
        required: ["matchPercentage", "missingKeywords", "missingSkills", "matchingSkills"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as JobMatchAnalysis;
}
