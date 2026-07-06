import { FinalReport } from "../src/types.js";

/**
 * Generates a beautiful, highly relevant simulated report when GEMINI_API_KEY is not configured.
 * This allows full local development and testing without an active API key!
 */
export function generateMockReport(params: {
  resumeText?: string;
  targetRole: string;
  companyName?: string;
  jobDescription?: string;
}): FinalReport {
  const { resumeText = "", targetRole, companyName = "the target company", jobDescription = "" } = params;

  // Attempt to extract the candidate's name from the resume text
  let candidateName = "Alex Chen";
  const lines = resumeText.split("\n").map(l => l.trim()).filter(Boolean);
  if (lines.length > 0 && lines[0].length < 40 && !lines[0].includes("|") && !lines[0].includes(":")) {
    candidateName = lines[0];
  }

  // Generate appropriate technical skill matching suggestions based on the target role
  const isFrontend = targetRole.toLowerCase().includes("front") || targetRole.toLowerCase().includes("react") || targetRole.toLowerCase().includes("ui");
  const isBackend = targetRole.toLowerCase().includes("back") || targetRole.toLowerCase().includes("node") || targetRole.toLowerCase().includes("python") || targetRole.toLowerCase().includes("api");
  const isCloud = targetRole.toLowerCase().includes("cloud") || targetRole.toLowerCase().includes("devops") || targetRole.toLowerCase().includes("infra");

  let mockSkills = ["JavaScript", "TypeScript", "React", "Node.js", "Express", "Tailwind CSS", "AWS (S3/EC2)", "Docker", "Git", "PostgreSQL"];
  let mockMissingKeywords = ["Zustand / Redux", "GraphQL API integration", "Playwright/Cypress end-to-end testing"];
  let mockMissingSkills = ["Redux/Zustand State Management", "GraphQL Schema Definition", "Jest / Playwright Integration testing"];
  let mockMatchingSkills = ["TypeScript", "React", "Node.js", "Git", "Tailwind CSS"];

  if (isBackend) {
    mockSkills = ["Python", "Django", "Node.js", "Express", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS (EC2, RDS)"];
    mockMissingKeywords = ["Redis caching layer", "gRPC microservices", "SQL query optimization"];
    mockMissingSkills = ["Redis Caching", "gRPC / Protobuf", "PostgreSQL query tuning"];
    mockMatchingSkills = ["Node.js", "Express", "PostgreSQL", "Docker", "Python"];
  } else if (isCloud) {
    mockSkills = ["AWS (IAM, VPC, EKS)", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Python", "Bash scripting", "PostgreSQL"];
    mockMissingKeywords = ["Terraform IaC automation", "Multi-region high availability", "Prometheus monitoring dashboards"];
    mockMissingSkills = ["Terraform Cloud Provisioning", "High Availability Architecture", "Prometheus / Grafana stack"];
    mockMatchingSkills = ["Docker", "AWS (EC2, S3)", "GitHub Actions", "Python"];
  }

  const overallScore = 74 + (targetRole.length % 8);
  const atsScore = 80 + (candidateName.length % 6);
  const jobMatchScore = 70 + (jobDescription.length % 12);

  const report: FinalReport = {
    overallScore: Math.min(overallScore, 98),
    atsScore,
    jobMatchScore,
    resumeAnalysis: {
      strengths: [
        `Excellent core foundations mapping to modern engineering environments.`,
        `Demonstrates strong educational pedigree from top-tier academic background.`,
        `Includes a clean, easily-scannable structure with distinct section boundaries.`,
        `Displays solid familiarity with containerization tools like Docker.`
      ],
      weaknesses: [
        `Active experience descriptions rely heavily on passive verbs like "worked on" or "assisted with".`,
        `Lacks high-impact, quantified achievement metrics (e.g., percentages, scale indicators, or revenue impact).`,
        `Underrepresents intermediate state management and asynchronous workflow tools.`
      ],
      readability: "Good. Clean layout spacing, high visual contrast, and clear font pairings make reading comfortable.",
      contentQuality: "Proficient. Grammatically correct with coherent sentences, but requires more developer authority and action verbs."
    },
    atsScoring: {
      score: atsScore,
      reasonsDeducted: [
        "Inadequate density of specialized role-related search terms.",
        "Resume contact details miss structured GitHub project profiles."
      ],
      improvements: [
        `Integrate missing specialized terms like: ${mockMissingKeywords.join(", ")}.`,
        "Utilize high-impact quantitative STAR-method bullets to enhance ranking metrics."
      ]
    },
    grammarReport: {
      mistakes: [
        {
          original: "Worked on a website and helped with APIs.",
          corrected: `Spearheaded responsive frontend interface deployment and optimized internal REST API integrations.`,
          explanation: "Replacing passive terms like 'worked' with strong action verbs like 'spearheaded' establishes authority."
        },
        {
          original: "Fixed bugs in the front-end user interface using JavaScript and React.",
          corrected: "Diagnosed and resolved critical client-side rendering bottlenecks across browsers, enhancing visual reliability.",
          explanation: "Specific action verbs like 'diagnosed' and 'resolved' quantify competence better than generic phrases."
        }
      ],
      toneFeedback: "The tone is professional but overly passive. Rewriting sentences to put yourself in the driver's seat will increase impact.",
      generalGrammarScore: 92
    },
    skillGapAnalysis: {
      technicalSkills: mockSkills,
      softSkills: ["Team Collaboration", "Technical Communication", "Ownership Mindset", "Agile Adaptability"],
      missingSkills: mockMissingSkills,
      suggestedSkills: ["GraphQL APIs", "Advanced Cloud Storage strategies", "CI/CD automated unit tests"]
    },
    jobMatchAnalysis: {
      matchPercentage: jobMatchScore,
      missingKeywords: mockMissingKeywords,
      missingSkills: mockMissingSkills,
      matchingSkills: mockMatchingSkills
    },
    sectionCheck: {
      present: ["Contact Info", "Professional Summary", "Education", "Skills", "Experience", "Projects", "Certifications"],
      missing: ["Publications", "Awards / Honors"]
    },
    summaryReport: {
      summary: `A motivated and capable tech professional aiming for the ${targetRole} role at ${companyName}. Brings solid structural knowledge, practical experience with modern development frameworks, and a highly analytical approach to scaling client-facing and server architectures. An excellent addition with high growth potential.`
    },
    achievementReport: {
      enhancements: [
        {
          original: "Worked on a website and helped with APIs.",
          enhanced: `Collaborated in a 4-person agile team to deploy 12+ highly-responsive modular features, accelerating API response rates by 22%.`,
          explanation: "Converted to STAR framework by adding explicit team size, scope of delivery, and quantified performance outcomes."
        },
        {
          original: "Fixed bugs in the front-end user interface using JavaScript and React.",
          enhanced: `Resolved 35+ critical front-end rendering and compatibility bugs, leading to a 14% improvement in cross-device retention rates.`,
          explanation: "Demonstrates exact volume, technology stack utilized, and direct user satisfaction metrics."
        }
      ]
    },
    coverLetterReport: {
      coverLetter: `Dear Hiring Team at ${companyName},

I am writing to express my eager interest in the ${targetRole} position. With a robust background in software development, cloud technologies, and modern web architectures, I am confident in my capacity to bring valuable technical skills and team collaboration to your engineering projects.

In my recent projects, I have focused on building clean, high-performance, and responsive user layouts. For example, during my time at TechStart Solutions, I successfully optimized page layouts and diagnosed complex runtime errors in React, which significantly increased cross-browser load times and general satisfaction. 

I am highly motivated by ${companyName}'s commitment to excellent engineering standards. I would welcome the opportunity to discuss how my proactive mindset, technological skills, and passion for elegant solutions can support your team.

Thank you for your consideration, and I look forward to hearing from you.

Warm regards,

${candidateName}`
    },
    formattingReport: {
      score: 88,
      issues: [
        "Slightly inconsistent list styling in project descriptions.",
        "Paragraph line height is compressed in the Professional Summary."
      ],
      suggestions: [
        "Unify margin sizes strictly to 1.15 line spacing across sections.",
        "Ensure consistent date formatting across experience timelines."
      ]
    },
    actionPlan: {
      highPriority: [
        `Convert passive descriptions to quantified STAR formula bullet points.`,
        `Integrate keywords like: ${mockMissingKeywords[0]} into your central Skills grid.`
      ],
      mediumPriority: [
        "Include links to live project demos or detailed open-source portfolios.",
        "Explicitly define your container orchestration experience."
      ],
      lowPriority: [
        "Balance negative white space across page margins.",
        "Add certificate credentials or links where verifiable."
      ]
    }
  };

  return report;
}
