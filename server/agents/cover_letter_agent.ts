import { getGeminiClient } from "../gemini.js";
import { Type } from "@google/genai";
import { CoverLetterReport } from "../../src/types.js";

/**
 * Cover Letter Agent
 * Responsibilities:
 * - Generate a professional cover letter using:
 *   - Resume
 *   - Company Name
 *   - Job Description
 *   - Target Role
 * - The cover letter should be concise, professional, and tailored to the selected job.
 */
export async function generateCoverLetter(
  resumeText: string,
  targetRole: string,
  companyName?: string,
  jobDescription?: string
): Promise<CoverLetterReport> {
  const ai = getGeminiClient();

  const effectiveCompany = companyName && companyName.trim() ? companyName.trim() : "Hiring Team";
  const effectiveJobDesc = jobDescription && jobDescription.trim().length > 10
    ? jobDescription
    : `A standard professional role of a ${targetRole} looking for an expert with high motivation, matching skills, and a strong track record of delivery.`;

  const prompt = `You are an expert Executive Resume Writer and Cover Letter Specialist.
Write a highly polished, professional, and tailored cover letter for a candidate applying for the role of "${targetRole}" at company "${effectiveCompany}".
Use the candidate's resume content to draw connections to the job description requirements.
The cover letter should:
- Be concise (approx. 250-350 words).
- Use a standard professional business structure (Salutation, Introduction connecting candidate to role, Body paragraph mapping resume accomplishments to job needs, Closing paragraph with call-to-action).
- Maintain an enthusiastic and highly professional tone.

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
          coverLetter: {
            type: Type.STRING,
            description: "The full, professional cover letter text, properly structured with spacing.",
          },
        },
        required: ["coverLetter"],
      },
    },
  });

  const text = response.text?.trim() || "{}";
  return JSON.parse(text) as CoverLetterReport;
}
