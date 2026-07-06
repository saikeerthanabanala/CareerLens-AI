import { parseResume } from "./resume_parser.js";
import { analyzeResume } from "./resume_analysis.js";
import { scoreAts } from "./ats_agent.js";
import { checkGrammar } from "./grammar_agent.js";
import { analyzeSkillGap } from "./skill_gap_agent.js";
import { matchJobDescription } from "./job_match_agent.js";
import { checkSections } from "./section_checker.js";
import { generateSummary } from "./summary_agent.js";
import { enhanceAchievements } from "./achievement_agent.js";
import { generateCoverLetter } from "./cover_letter_agent.js";
import { analyzeFormatting } from "./formatting_agent.js";
import { generateActionPlan } from "./action_plan_agent.js";
import { FinalReport } from "../../src/types.js";
import { generateMockReport } from "../mock_report.js";

/**
 * Orchestrator Agent
 * Coordinates all other agents and compiles a comprehensive Final Report.
 */
export async function orchestrateAnalysis(params: {
  resumeText?: string;
  pdfBase64?: string;
  jobDescription?: string;
  companyName?: string;
  targetRole: string;
}): Promise<FinalReport> {
  const { resumeText, pdfBase64, jobDescription, companyName, targetRole } = params;

  // Seamless fallback for local developers/users running without a Gemini API Key set
  if (!process.env.GEMINI_API_KEY) {
    console.log("[Orchestrator] GEMINI_API_KEY is missing. Generating high-fidelity mock analysis report (Demo Mode)...");
    return generateMockReport({
      resumeText,
      targetRole,
      companyName,
      jobDescription,
    });
  }

  // Step 1: Preprocess and clean the resume using the Parsing Agent
  const cleanedResume = await parseResume({ rawText: resumeText, pdfBase64 });

  // Step 2: Execute core analytical agents in parallel for maximum performance
  const [
    analysis,
    ats,
    grammar,
    skillGap,
    jobMatch,
    sectionCheck,
    summary,
    achievements,
    coverLetter,
    formatting,
  ] = await Promise.all([
    analyzeResume(cleanedResume, targetRole),
    scoreAts(cleanedResume, targetRole),
    checkGrammar(cleanedResume),
    analyzeSkillGap(cleanedResume, targetRole),
    matchJobDescription(cleanedResume, targetRole, jobDescription),
    checkSections(cleanedResume),
    generateSummary(cleanedResume, targetRole),
    enhanceAchievements(cleanedResume),
    generateCoverLetter(cleanedResume, targetRole, companyName, jobDescription),
    analyzeFormatting(cleanedResume),
  ]);

  // Step 3: Run the Action Plan Agent with computed metrics
  const actionPlan = await generateActionPlan(
    cleanedResume,
    targetRole,
    ats.score,
    grammar.generalGrammarScore,
    formatting.score,
    jobMatch.matchPercentage
  );

  // Step 4: Calculate an overall weighted composite resume score (0-100)
  // Weighted: 35% ATS score, 25% Job Match, 15% Grammar, 15% Sections present, 10% Formatting
  const sectionScore = Math.round(
    (sectionCheck.present.length / (sectionCheck.present.length + sectionCheck.missing.length || 1)) * 100
  );
  
  const overallScore = Math.round(
    ats.score * 0.35 +
    jobMatch.matchPercentage * 0.25 +
    grammar.generalGrammarScore * 0.15 +
    sectionScore * 0.15 +
    formatting.score * 0.10
  );

  // Step 5: Consolidate everything into a single structured report
  const finalReport: FinalReport = {
    overallScore: Math.min(Math.max(overallScore, 0), 100),
    atsScore: ats.score,
    jobMatchScore: jobMatch.matchPercentage,
    resumeAnalysis: analysis,
    atsScoring: ats,
    grammarReport: grammar,
    skillGapAnalysis: skillGap,
    jobMatchAnalysis: jobMatch,
    sectionCheck,
    summaryReport: summary,
    achievementReport: achievements,
    coverLetterReport: coverLetter,
    formattingReport: formatting,
    actionPlan,
  };

  return finalReport;
}
