import { getGeminiClient } from "../gemini.js";

/**
 * Resume Parsing Agent
 * Responsibilities:
 * - Extract and preprocess text from PDF resumes or raw text.
 * - Identify sections automatically.
 * - Clean extracted text.
 * - Preserve headings where possible.
 */
export async function parseResume(params: { rawText?: string; pdfBase64?: string }): Promise<string> {
  const ai = getGeminiClient();
  const { rawText, pdfBase64 } = params;
  
  const prompt = `You are an expert Resume Parsing Agent. Your responsibility is to clean, restructure, and preprocess a resume.
Identify logical sections (e.g., Contact Information, Professional Summary, Experience, Education, Skills, Projects, Certifications, Achievements) and format them with clear, professional headings.
Preserve bullet points, dates, and metrics. Clean any scanning artifacts, double spaces, or broken lines while maintaining the natural hierarchy.

Return only the beautifully formatted, clean, structured text version of the resume with standard section headings. Do not add any introductory or explanatory text outside of the formatted resume itself.`;

  let contents: any[] = [];

  if (pdfBase64) {
    // Strip data URL prefix if present
    const cleanBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/, "");
    contents = [
      {
        inlineData: {
          mimeType: "application/pdf",
          data: cleanBase64,
        },
      },
      prompt,
    ];
  } else if (rawText) {
    contents = [
      `Resume Raw Text:\n${rawText}\n\n${prompt}`
    ];
  } else {
    throw new Error("No resume text or PDF file provided.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: contents,
  });

  return response.text?.trim() || rawText || "Parsed Resume";
}

