export interface ResumeAnalysis {
  strengths: string[];
  weaknesses: string[];
  readability: string;
  contentQuality: string;
}

export interface AtsScoring {
  score: number;
  reasonsDeducted: string[];
  improvements: string[];
}

export interface GrammarMistake {
  original: string;
  corrected: string;
  explanation: string;
}

export interface GrammarReport {
  mistakes: GrammarMistake[];
  toneFeedback: string;
  generalGrammarScore: number;
}

export interface SkillGapAnalysis {
  technicalSkills: string[];
  softSkills: string[];
  missingSkills: string[];
  suggestedSkills: string[];
}

export interface JobMatchAnalysis {
  matchPercentage: number;
  missingKeywords: string[];
  missingSkills: string[];
  matchingSkills: string[];
}

export interface SectionCheck {
  present: string[];
  missing: string[];
}

export interface SummaryReport {
  summary: string;
}

export interface AchievementEnhancement {
  original: string;
  enhanced: string;
  explanation: string;
}

export interface AchievementReport {
  enhancements: AchievementEnhancement[];
}

export interface CoverLetterReport {
  coverLetter: string;
}

export interface FormattingReport {
  score: number;
  issues: string[];
  suggestions: string[];
}

export interface ActionPlan {
  highPriority: string[];
  mediumPriority: string[];
  lowPriority: string[];
}

export interface FinalReport {
  overallScore: number;
  atsScore: number;
  jobMatchScore: number;
  resumeAnalysis: ResumeAnalysis;
  atsScoring: AtsScoring;
  grammarReport: GrammarReport;
  skillGapAnalysis: SkillGapAnalysis;
  jobMatchAnalysis: JobMatchAnalysis;
  sectionCheck: SectionCheck;
  summaryReport: SummaryReport;
  achievementReport: AchievementReport;
  coverLetterReport: CoverLetterReport;
  formattingReport: FormattingReport;
  actionPlan: ActionPlan;
}

export interface AnalysisRequest {
  resumeText: string;
  jobDescription?: string;
  companyName?: string;
  targetRole: string;
}

export interface AnalysisResponse {
  success: boolean;
  error?: string;
  report?: FinalReport;
}
