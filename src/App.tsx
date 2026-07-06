import React, { useState, useRef } from "react";
import {
  Brain,
  Sparkles,
  FileText,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Upload,
  Briefcase,
  Building,
  Target,
  ClipboardList,
  Copy,
  Check,
  Award,
  BookOpen,
  FileCheck,
  Eye,
  RefreshCw,
  FileDown,
  Sparkle,
  Layers,
  CheckSquare,
  HelpCircle,
  Clock
} from "lucide-react";
import { FinalReport } from "./types";

// Realistic sample data for immediate test drive
const SAMPLE_RESUME = `Alex Chen
San Francisco, CA | alex.chen@example.com | github.com/alexchen | linkedin.com/in/alexchen

PROFESSIONAL SUMMARY
Motivated Software Engineering Graduate with hand-on experience building web applications. Skilled in React, Node.js, and Cloud architectures. Interested in solving complex scalability issues and optimization problems.

EDUCATION
B.S. in Computer Science | University of California, Berkeley
Graduation: May 2025 | GPA: 3.75

SKILLS
- Languages: JavaScript, TypeScript, Python, HTML/CSS, SQL
- Frameworks: React, Express, Tailwind CSS, PostgreSQL
- Developer Tools: Git, VS Code, Docker, GitHub Actions, AWS (S3, EC2)

EXPERIENCE
Software Engineering Intern | TechStart Solutions | June 2024 - Sept 2024
- Worked on a website and helped with APIs.
- Assisted the development team in moving services to cloud platforms.
- Fixed bugs in the front-end user interface using JavaScript and React.
- Wrote tests to check code quality and ensure high-grade deliveries.

PROJECTS
DevHub - Developers Collaborative Portal | Jan 2024 - May 2024
- Developed a web application using React and Node.js for developer interaction.
- Designed schema architectures and database layout using PostgreSQL.
- Made it easy for users to upload code files and share posts.
- Deployed the application to AWS and handled simple server monitoring.

CERTIFICATIONS
- AWS Certified Cloud Practitioner (2024)
- React Deep Dive Course Completion Certificate (2023)`;

const SAMPLE_JD = `We are seeking a Senior/Associate Cloud Software Engineer to build and scale distributed platforms.
The ideal candidate will design robust APIs, optimize database queries, and drive infrastructure reliability using modern JavaScript/TypeScript, Go, or Python.

Key Responsibilities:
- Design, build, and maintain high-performance, scalable API services.
- Spearhead migrations to Cloud environments (AWS/GCP), focusing on secure containerization.
- Implement server-side caching and balance loads dynamically to support 10k+ RPS.
- Conduct code reviews, author comprehensive test suites, and champion CI/CD standards.

Requirements:
- Strong command of TypeScript, React, and server backend architectures (Node.js/Express).
- Experience with relational databases like PostgreSQL/MySQL.
- Excellent understanding of Cloud infrastructure (AWS/GCP), load balancers, caching, and scalability.
- Exceptional communication, soft skills, and an ownership mindset.`;

export default function App() {
  // Input states
  const [targetRole, setTargetRole] = useState("Software Engineer (Cloud)");
  const [companyName, setCompanyName] = useState("Google Cloud");
  const [jobDescription, setJobDescription] = useState(SAMPLE_JD);
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [pdfFileName, setPdfFileName] = useState<string | null>(null);

  // App UI states
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [report, setReport] = useState<FinalReport | null>(null);
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "analysis" | "ats" | "skills" | "match" | "summary" | "cover" | "final"
  >("dashboard");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    fetch("/api/config")
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.hasApiKey === "boolean") {
          setHasApiKey(data.hasApiKey);
        }
      })
      .catch((err) => console.error("Error loading API config:", err));
  }, []);

  // Trigger copy feedback
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Convert uploaded PDF file to Base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        alert("Please upload a PDF file only.");
        return;
      }
      setPdfFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        setPdfBase64(base64String);
        // Clear raw text to let PDF take precedence, or keep it as backup
        setResumeText("");
      };
      reader.onerror = () => {
        alert("Failed to read the PDF file.");
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        alert("Please upload a PDF file only.");
        return;
      }
      setPdfFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        setPdfBase64(base64String);
        setResumeText("");
      };
      reader.readAsDataURL(file);
    }
  };

  // Fill in demo values
  const handleLoadDemo = () => {
    setResumeText(SAMPLE_RESUME);
    setJobDescription(SAMPLE_JD);
    setTargetRole("Software Engineer (Cloud)");
    setCompanyName("Google Cloud");
    setPdfBase64(null);
    setPdfFileName(null);
  };

  // Run all agents
  const handleAnalyze = async () => {
    if (!resumeText.trim() && !pdfBase64) {
      alert("Please upload a PDF resume or paste your resume text first.");
      return;
    }
    if (!targetRole.trim()) {
      alert("Please specify a target role.");
      return;
    }

    setLoading(true);
    setReport(null);
    
    const messages = [
      "Resume Parser Agent: Extracting structured sections...",
      "Resume Analysis Agent: Evaluating strengths & weaknesses...",
      "ATS Scoring Agent: Analyzing layout & metadata barriers...",
      "Skill Gap Agent: Mappings semantic keywords...",
      "Job Match Agent: Comparing match percentages...",
      "Grammar Agent: Auditing sentence structure & word choices...",
      "Achievement Agent: Elevating bullet points with quantitative impact...",
      "Formatting Agent: Inspecting spacing, margins, & typographic flow...",
      "Action Plan Agent: Preparing prioritized roadmap...",
      "Cover Letter Agent: Drafting customized presentation..."
    ];

    let currentMsgIdx = 0;
    setStatusMessage(messages[0]);

    const interval = setInterval(() => {
      currentMsgIdx = (currentMsgIdx + 1) % messages.length;
      setStatusMessage(messages[currentMsgIdx]);
    }, 1800);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: resumeText || undefined,
          pdfBase64: pdfBase64 || undefined,
          jobDescription: jobDescription || undefined,
          companyName: companyName || undefined,
          targetRole: targetRole,
        }),
      });

      const data = await response.json();
      clearInterval(interval);

      if (data.success && data.report) {
        setReport(data.report);
        setActiveTab("dashboard");
      } else {
        alert(data.error || "An error occurred while analyzing the resume.");
      }
    } catch (err: any) {
      clearInterval(interval);
      alert("Failed to communicate with the AI agent servers. Check connection.");
    } finally {
      setLoading(false);
      setStatusMessage("");
    }
  };

  // Export complete report as HTML/Printer print
  const handlePrint = () => {
    window.print();
  };

  // Quick stats color mapping
  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 70) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-rose-400 bg-rose-500/10 border-rose-500/20";
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 85) return "bg-emerald-500 shadow-emerald-500/30";
    if (score >= 70) return "bg-amber-500 shadow-amber-500/30";
    return "bg-rose-500 shadow-rose-500/30";
  };

  return (
    <div className="flex h-screen w-full bg-[#0F172A] text-slate-200 font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-[300px] bg-[#020617] border-r border-slate-800/80 p-6 flex flex-col gap-6 shrink-0 overflow-y-auto select-none">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Brain className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              CareerLens <span className="text-indigo-400 font-semibold">AI</span>
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Multi-Agent Concierge
            </span>
          </div>
        </div>

        {/* API Key Status Indicator */}
        {hasApiKey !== null && (
          <div className={`p-3 rounded-lg border text-[11px] leading-relaxed select-none ${
            hasApiKey 
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
              : "bg-amber-500/10 border-amber-500/20 text-amber-300"
          }`}>
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[9px] mb-1">
              <span className={`w-1.5 h-1.5 rounded-full ${hasApiKey ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-pulse"}`} />
              {hasApiKey ? "Gemini Live Mode" : "Offline Demo Mode"}
            </div>
            {hasApiKey 
              ? "All agents are connected and running on live Google Gemini models."
              : "No GEMINI_API_KEY found in your env. Running offline with smart, dynamic mock analyses!"
            }
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-col gap-5 mt-2">
          
          {/* Resume Upload Box */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold px-1">
                Resume PDF Upload
              </label>
              {pdfFileName && (
                <button
                  onClick={() => {
                    setPdfBase64(null);
                    setPdfFileName(null);
                  }}
                  className="text-[10px] text-rose-400 hover:underline font-semibold"
                >
                  Clear File
                </button>
              )}
            </div>

            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-5 border-2 border-dashed rounded-xl cursor-pointer text-center transition-all ${
                isDragging
                  ? "border-indigo-400 bg-indigo-500/10"
                  : pdfFileName
                  ? "border-emerald-500/30 bg-slate-900/40"
                  : "border-slate-800 hover:border-slate-700 bg-slate-900/20"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="application/pdf"
                className="hidden"
              />
              {pdfFileName ? (
                <div className="flex flex-col items-center">
                  <FileCheck className="w-8 h-8 text-emerald-400 mb-2" />
                  <p className="text-xs text-emerald-300 font-semibold truncate max-w-full">
                    {pdfFileName}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Ready for multi-agent parsing
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Upload className="w-8 h-8 text-slate-500 mb-2" />
                  <span className="text-xs text-slate-300 font-semibold">
                    Drag PDF or Click
                  </span>
                  <p className="text-[9px] text-slate-500 mt-1">
                    Upload fully native or scanned PDF
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Backup Paste Panel (If no PDF uploaded) */}
          {!pdfBase64 && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold px-1">
                Resume Plain Text
              </label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste whole resume here (markdown, word text)..."
                className="w-full h-20 bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300 font-mono resize-none focus:border-indigo-500/60 outline-none transition-colors"
              />
            </div>
          )}

          {/* Target Role input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold px-1">
              Target Role
            </label>
            <div className="relative">
              <Target className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Frontend Engineer"
                className="w-full bg-slate-900/60 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:border-indigo-500/60 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Target Company */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold px-1">
              Target Company (Optional)
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Stripe, Netflix"
                className="w-full bg-slate-900/60 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:border-indigo-500/60 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Job Description paste box */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold px-1">
              Job Description (Recommended)
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste entire job description from listing..."
              className="w-full h-24 bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300 resize-none focus:border-indigo-500/60 outline-none transition-colors"
            />
          </div>

          {/* Primary Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className={`w-full font-semibold py-3 rounded-xl flex items-center justify-center gap-2.5 transition-all text-sm select-none shadow-lg ${
              loading
                ? "bg-slate-800 text-slate-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20 hover:scale-[1.02]"
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                <span>Running Agents...</span>
              </>
            ) : (
              <>
                <span>Analyze Resume</span>
                <Sparkles className="w-4 h-4 text-indigo-200" />
              </>
            )}
          </button>

          {/* Demo Button */}
          {!loading && (
            <button
              onClick={handleLoadDemo}
              className="text-center text-[11px] text-slate-400 hover:text-indigo-300 transition-colors py-1 bg-slate-900/30 border border-slate-800/80 rounded-lg hover:border-indigo-500/20"
            >
              Load Demo Resume & Job Specs
            </button>
          )}

        </div>

        {/* Footer / Status area */}
        <div className="mt-auto pt-4 border-t border-slate-800/60">
          {loading ? (
            <div className="p-4 bg-slate-900/40 rounded-xl border border-indigo-500/20 animate-pulse">
              <p className="text-[11px] text-indigo-300 font-semibold mb-1 uppercase tracking-wider flex items-center gap-1">
                <Sparkle className="w-3 h-3 text-indigo-400 shrink-0" /> Status Monitor
              </p>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                {statusMessage}
              </p>
            </div>
          ) : (
            <div className="p-4 bg-slate-900/20 rounded-xl border border-slate-800/40">
              <p className="text-[10px] text-slate-500 font-semibold mb-1 uppercase tracking-wider">
                System Active
              </p>
              <p className="text-xs text-slate-400 leading-relaxed italic">
                All 12 cognitive agents are synchronized and ready. Upload your resume to begin semantic modeling.
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* TOP BAR / NAVIGATION */}
        <header className="h-16 border-b border-slate-800/80 flex items-center justify-between px-8 bg-[#0F172A]/80 shrink-0 select-none">
          <div className="flex gap-1 overflow-x-auto max-w-full">
            {[
              { id: "dashboard", label: "Dashboard", badge: "Live" },
              { id: "analysis", label: "Detailed Analysis", badge: report ? "✓" : "" },
              { id: "ats", label: "ATS Report", badge: report?.atsScore ? `${report.atsScore}%` : "" },
              { id: "skills", label: "Skills Matrix", badge: "" },
              { id: "match", label: "Job Match", badge: report?.jobMatchScore ? `${report.jobMatchScore}%` : "" },
              { id: "summary", label: "AI Summary", badge: "" },
              { id: "cover", label: "Cover Letter", badge: "" },
              { id: "final", label: "Final Report", badge: "Printable" }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  if (!report) {
                    alert("Please click 'Analyze Resume' to generate results first!");
                    return;
                  }
                  setActiveTab(t.id as any);
                }}
                className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all flex items-center gap-2 shrink-0 ${
                  activeTab === t.id
                    ? "bg-indigo-600/10 text-white border border-indigo-500/25 shadow-sm shadow-indigo-600/10"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 border border-transparent"
                } ${!report ? "opacity-40 cursor-not-allowed" : ""}`}
                disabled={!report}
              >
                <span>{t.label}</span>
                {t.badge && (
                  <span className="text-[9px] px-1.5 py-0.5 bg-slate-900 rounded text-indigo-400 font-bold tracking-tight border border-slate-800">
                    {t.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {report && (
              <button
                onClick={handlePrint}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700/60 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Export Report</span>
              </button>
            )}
          </div>
        </header>

        {/* INSIDE DASHBOARD DISPLAY AREA */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Welcome Screen - No resume analyzed yet */}
          {!report && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6 select-none py-12">
              <div className="w-20 h-20 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/25 shadow-2xl shadow-indigo-500/10">
                <Brain className="w-10 h-10 text-indigo-400" />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-extrabold text-white tracking-tight">
                  CareerLens <span className="text-indigo-400 font-semibold">AI</span> Dashboard
                </h1>
                <p className="text-base text-slate-400">
                  See Your Resume Through Recruiters' and Heuristic Parsers' Eyes
                </p>
              </div>
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                Upload your resume in PDF format or paste the plain text, specify your desired target job, and our AI orchestrator will run 12 specialized agents in parallel to audit, score, rewrite, and elevate your application instantly.
              </p>
              
              <div className="grid grid-cols-2 gap-4 w-full pt-4">
                <div className="bg-slate-800/20 border border-slate-800 p-4 rounded-xl text-left">
                  <div className="flex items-center gap-2 mb-2 text-indigo-400">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Multi-Agent Engine</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Includes Resume Parser, ATS Scorer, Writing Analyst, Skill Gap Audit, and Section Validator.
                  </p>
                </div>
                <div className="bg-slate-800/20 border border-slate-800 p-4 rounded-xl text-left">
                  <div className="flex items-center gap-2 mb-2 text-indigo-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Actionable Solutions</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Generates a customized priority Action Plan, professional cover letter, and STAR-formula accomplishment improvements.
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={handleLoadDemo}
                  className="px-6 py-3 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 hover:border-indigo-500/50 text-indigo-300 rounded-xl text-xs font-bold tracking-wide transition-all shadow-lg active:scale-95"
                >
                  Quick Start: Load Demo Resume & Job Specs
                </button>
              </div>
            </div>
          )}

          {/* ACTIVE REPORTS SHOWN IF PRESENT */}
          {report && (
            <>
              {/* METRIC SCORE CARD STRIP */}
              <section className="grid grid-cols-3 gap-6">
                {/* Score 1 */}
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-2 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Overall Match Score
                    </span>
                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="flex items-end gap-2 mt-2">
                    <span className="text-5xl font-extrabold text-white tracking-tight">
                      {report.overallScore}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getScoreColor(report.overallScore)} mb-2`}>
                      {report.overallScore >= 85 ? "Excellent" : report.overallScore >= 70 ? "Good" : "Needs Review"}
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div
                      style={{ width: `${report.overallScore}%` }}
                      className={`h-full transition-all duration-1000 ${getScoreBarColor(report.overallScore)}`}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Weighted composite score from all active auditing agents
                  </p>
                </div>

                {/* Score 2 */}
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-2 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      ATS Compatibility
                    </span>
                    <Layers className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex items-end gap-2 mt-2">
                    <span className="text-5xl font-extrabold text-white tracking-tight">
                      {report.atsScore}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getScoreColor(report.atsScore)} mb-2`}>
                      {report.atsScore >= 85 ? "ATS Safe" : report.atsScore >= 70 ? "Moderate Risks" : "Critical Warnings"}
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div
                      style={{ width: `${report.atsScore}%` }}
                      className={`h-full transition-all duration-1000 ${getScoreBarColor(report.atsScore)}`}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Estimated compliance parsing score to clear layout and metadata screeners
                  </p>
                </div>

                {/* Score 3 */}
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-2 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Job Description Fit
                    </span>
                    <Briefcase className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="flex items-end gap-2 mt-2">
                    <span className="text-5xl font-extrabold text-white tracking-tight">
                      {report.jobMatchScore}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getScoreColor(report.jobMatchScore)} mb-2`}>
                      {report.jobMatchScore >= 85 ? "High Fit" : report.jobMatchScore >= 70 ? "Moderate Fit" : "Low Alignment"}
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div
                      style={{ width: `${report.jobMatchScore}%` }}
                      className={`h-full transition-all duration-1000 ${getScoreBarColor(report.jobMatchScore)}`}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Semantic alignment to responsibilities and core tech keywords
                  </p>
                </div>
              </section>

              {/* TAB 1: DASHBOARD */}
              {activeTab === "dashboard" && (
                <div className="grid grid-cols-12 gap-8">
                  
                  {/* Left Column: Action Plan Checklist */}
                  <div className="col-span-8 space-y-6">
                    <div className="bg-slate-800/20 rounded-2xl border border-slate-800/80 p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                            <ClipboardList className="w-4 h-4 text-indigo-400" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">Priority Action Plan</h3>
                            <p className="text-[11px] text-slate-400">Step-by-step roadmap designed by your career agents</p>
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded border border-indigo-500/20 uppercase tracking-wider">
                          {(report.actionPlan.highPriority.length + report.actionPlan.mediumPriority.length + report.actionPlan.lowPriority.length)} Recommended Steps
                        </span>
                      </div>

                      <div className="space-y-4">
                        {/* High Priority */}
                        {report.actionPlan.highPriority.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-4 p-4 bg-rose-500/5 border border-rose-500/20 rounded-xl">
                            <div className="mt-1 w-5 h-5 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
                              <AlertTriangle className="w-3 h-3 text-rose-400" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-rose-300 uppercase tracking-wider">High Priority</p>
                              <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">{item}</p>
                            </div>
                          </div>
                        ))}

                        {/* Medium Priority */}
                        {report.actionPlan.mediumPriority.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-4 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                            <div className="mt-1 w-5 h-5 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                              <Sparkles className="w-3 h-3 text-amber-400" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">Medium Priority</p>
                              <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">{item}</p>
                            </div>
                          </div>
                        ))}

                        {/* Low Priority */}
                        {report.actionPlan.lowPriority.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-4 p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                            <div className="mt-1 w-5 h-5 rounded-full bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shrink-0">
                              <CheckSquare className="w-3 h-3 text-indigo-400" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Low Priority</p>
                              <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">{item}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Section Validation checklist in dashboard */}
                    <div className="bg-slate-800/20 rounded-2xl border border-slate-800/80 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Essential Section Audit</h4>
                        <span className="text-[11px] text-slate-400">
                          {report.sectionCheck.present.length} of {(report.sectionCheck.present.length + report.sectionCheck.missing.length)} elements found
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        {report.sectionCheck.present.map((sec, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-slate-900/30 border border-slate-800/60 rounded-lg">
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="text-xs text-slate-300 font-medium">{sec}</span>
                          </div>
                        ))}
                        {report.sectionCheck.missing.map((sec, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-rose-500/5 border border-rose-500/10 rounded-lg">
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            <span className="text-xs text-slate-400 font-medium line-through decoration-rose-500/20">{sec} (Missing)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Semantic Gap Overview & Recruiter Preview */}
                  <div className="col-span-4 space-y-6">
                    {/* Grammar quick indicator */}
                    <div className="bg-[#020617] rounded-2xl border border-slate-800/80 p-6">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                        Grammar & Writing Quality
                      </h3>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-slate-300 font-semibold">Writing Index Score</span>
                        <span className="text-base font-bold text-indigo-400">{report.grammarReport.generalGrammarScore}/100</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed italic mb-4">
                        "{report.grammarReport.toneFeedback}"
                      </p>
                      <button
                        onClick={() => setActiveTab("analysis")}
                        className="w-full text-center text-xs font-bold text-indigo-400 hover:text-indigo-300 hover:underline flex items-center justify-center gap-1.5"
                      >
                        <span>Review Suggested Edits</span>
                        <TrendingUp className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Skill radar quick tags */}
                    <div className="bg-[#020617] rounded-2xl border border-slate-800/80 p-6">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                        Skill Gaps Identified
                      </h3>
                      <div className="space-y-4">
                        {report.skillGapAnalysis.missingSkills.length > 0 ? (
                          <div className="space-y-2">
                            <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider block">
                              Missing from Resume
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {report.skillGapAnalysis.missingSkills.slice(0, 5).map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 border border-rose-500/20 rounded bg-rose-500/5 text-rose-300 text-[10px] font-semibold"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-emerald-400 font-semibold">✓ No critical hard skill gaps detected!</p>
                        )}

                        <div className="pt-4 border-t border-slate-800/80">
                          <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-2">
                            AI Generated Executive Summary
                          </span>
                          <p className="text-xs leading-relaxed text-slate-300 font-serif italic">
                            "{report.summaryReport.summary}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: DETAILED ANALYSIS */}
              {activeTab === "analysis" && (
                <div className="space-y-6">
                  {/* Card with evaluation summary */}
                  <div className="bg-slate-800/30 border border-slate-800 p-6 rounded-2xl space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                      Executive Quality Review
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Readability Audit</span>
                        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                          <p className="text-sm text-slate-200 leading-relaxed font-medium">
                            {report.resumeAnalysis.readability}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Content Depth & Quality</span>
                        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                          <p className="text-sm text-slate-200 leading-relaxed font-medium">
                            {report.resumeAnalysis.contentQuality}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Strengths */}
                    <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-2xl space-y-4">
                      <h4 className="text-sm font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 shrink-0" /> Key Resume Strengths
                      </h4>
                      <ul className="space-y-3">
                        {report.resumeAnalysis.strengths.map((str, idx) => (
                          <li key={idx} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                            <span className="text-emerald-500 font-bold">•</span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses */}
                    <div className="bg-rose-500/5 border border-rose-500/20 p-6 rounded-2xl space-y-4">
                      <h4 className="text-sm font-extrabold text-rose-400 uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" /> Areas for Correction
                      </h4>
                      <ul className="space-y-3">
                        {report.resumeAnalysis.weaknesses.map((weak, idx) => (
                          <li key={idx} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                            <span className="text-rose-500 font-bold">•</span>
                            <span>{weak}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Grammar proofreading corrections */}
                  <div className="bg-slate-800/20 border border-slate-800 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
                        Spelling, Grammar & Phrasing Corrections
                      </h4>
                      <span className="text-xs text-indigo-400 font-bold">
                        Writing Health Indicator: {report.grammarReport.generalGrammarScore}%
                      </span>
                    </div>

                    {report.grammarReport.mistakes.length > 0 ? (
                      <div className="space-y-4">
                        {report.grammarReport.mistakes.map((m, idx) => (
                          <div key={idx} className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
                            <div className="flex justify-between text-xs font-semibold">
                              <span className="text-rose-400">Original text contains error / passive tone:</span>
                              <span className="text-emerald-400">Proposed Rewrite:</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-lg text-xs text-slate-400 italic">
                                "{m.original}"
                              </div>
                              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg text-xs text-slate-200 font-semibold font-serif">
                                "{m.corrected}"
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 mt-1 pl-1">
                              <span className="font-bold text-indigo-400">Agent Explanation:</span> {m.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-center">
                        <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-300">Pristine grammar! No spelling or phrasing errors were flag by our writing agent.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: ATS REPORT */}
              {activeTab === "ats" && (
                <div className="space-y-6">
                  <div className="bg-slate-800/30 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Layers className="w-5 h-5 text-indigo-400" />
                        ATS Parsing Vulnerability Check
                      </h3>
                      <p className="text-sm text-slate-400">
                        This score is an estimate based on technical layout compliance, bullet syntax, and structural parsing tests.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-5xl font-extrabold text-white">{report.atsScoring.score}</span>
                      <span className="text-slate-500 text-lg">/100</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Points deducted issues */}
                    <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2">
                        <XCircle className="w-4 h-4 shrink-0" /> Parser Score Deductions
                      </h4>
                      {report.atsScoring.reasonsDeducted.length > 0 ? (
                        <ul className="space-y-3">
                          {report.atsScoring.reasonsDeducted.map((item, idx) => (
                            <li key={idx} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                              <span className="text-rose-500 font-bold mt-1 shrink-0">!</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-400">No deductions recorded.</p>
                      )}
                    </div>

                    {/* Suggestions */}
                    <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 shrink-0" /> Recommended Formatting Fixes
                      </h4>
                      <ul className="space-y-3">
                        {report.atsScoring.improvements.map((item, idx) => (
                          <li key={idx} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                            <span className="text-emerald-500 font-bold mt-1 shrink-0">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Formatting audit agent output */}
                  <div className="bg-[#020617] rounded-2xl border border-slate-800/80 p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
                      <span className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                        Document Typography & Layout Audit
                      </span>
                      <span className="text-xs bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded font-bold">
                        Readability Index: {report.formattingReport.score}/100
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Visual Layout Impediments</span>
                        <ul className="space-y-2">
                          {report.formattingReport.issues.map((issue, idx) => (
                            <li key={idx} className="text-xs text-slate-400 flex items-start gap-1.5 leading-relaxed">
                              <span className="text-rose-400 shrink-0">•</span>
                              <span>{issue}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Typography Optimization Roadmap</span>
                        <ul className="space-y-2">
                          {report.formattingReport.suggestions.map((sug, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5 leading-relaxed">
                              <span className="text-indigo-400 shrink-0">✓</span>
                              <span>{sug}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: SKILLS ANALYSIS */}
              {activeTab === "skills" && (
                <div className="space-y-6">
                  <div className="bg-slate-800/20 border border-slate-800 p-6 rounded-2xl space-y-4">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Award className="w-5 h-5 text-indigo-400" />
                      Semantic Skills Identification Matrix
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Our parsing agents extracted these competencies from your resume structure. Ensure high-priority, domain-specific technical abilities are explicitly defined in the top third of your resume document.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Hard Tech Skills */}
                    <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                        Technical & Engineering Capabilities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {report.skillGapAnalysis.technicalSkills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-lg bg-slate-850 border border-slate-800 text-xs text-slate-200 font-mono font-medium hover:border-slate-700 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Soft / Hybrid Skills */}
                    <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                        Professional & Interpersonal Assets
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {report.skillGapAnalysis.softSkills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-lg bg-slate-850 border border-slate-800 text-xs text-slate-300 font-medium hover:border-slate-700 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Missing & Recommendations */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-rose-500/5 border border-rose-500/10 p-6 rounded-2xl space-y-3">
                      <span className="text-xs font-extrabold text-rose-400 uppercase tracking-wider block">
                        Crucial Missing Role Skills
                      </span>
                      <ul className="space-y-2">
                        {report.skillGapAnalysis.missingSkills.map((skill, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-indigo-500/5 border border-indigo-500/10 p-6 rounded-2xl space-y-3">
                      <span className="text-xs font-extrabold text-indigo-300 uppercase tracking-wider block">
                        Upskilling Recommendations
                      </span>
                      <ul className="space-y-2">
                        {report.skillGapAnalysis.suggestedSkills.map((skill, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: JOB MATCH */}
              {activeTab === "match" && (
                <div className="space-y-6">
                  <div className="bg-slate-800/30 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-white">
                        Target Role Relevance Analysis
                      </h3>
                      <p className="text-xs text-slate-400">
                        Analyzing resume contents against ideal job specifications for: <span className="text-indigo-400 font-bold">{targetRole}</span>
                      </p>
                    </div>
                    <div className="bg-slate-900 px-6 py-4 rounded-xl border border-slate-850 text-center shrink-0">
                      <span className="text-4xl font-extrabold text-white">{report.jobMatchAnalysis.matchPercentage}%</span>
                      <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-1">Semantic Match</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Matching Skills */}
                    <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" /> Strong Technical Matches
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {report.jobMatchAnalysis.matchingSkills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs rounded-md font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing Keywords */}
                    <div className="bg-rose-500/5 border border-rose-500/20 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" /> Crucial Missing Keywords
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {report.jobMatchAnalysis.missingKeywords.map((kw, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-rose-500/10 text-rose-300 border border-rose-500/20 text-xs rounded-md font-medium"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bulletpoint enhancement STAR / Google XYZ Formula */}
                  <div className="bg-slate-800/20 border border-slate-800 rounded-2xl p-6 space-y-5">
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                        STAR Method Achievement Enhancements
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                        Our career agents analyzed passive sentences in your resume and converted them using Google's metric-driven XYZ formula (<span className="italic">Accomplished [X] as measured by [Y], by doing [Z]</span>).
                      </p>
                    </div>

                    <div className="space-y-4">
                      {report.achievementReport.enhancements.map((item, idx) => (
                        <div key={idx} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-3">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Weak Bulletpoint</span>
                              <p className="text-xs text-rose-300 line-through pl-2 border-l border-rose-500/30 font-medium">
                                "{item.original}"
                              </p>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">STAR / Google XYZ Upgrade</span>
                              <p className="text-xs text-emerald-300 font-bold pl-2 border-l border-emerald-500/40 font-serif">
                                "{item.enhanced}"
                              </p>
                            </div>
                          </div>
                          <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                            <span className="font-semibold text-indigo-400">Strategy:</span> {item.explanation}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: AI SUMMARY */}
              {activeTab === "summary" && (
                <div className="space-y-6">
                  <div className="bg-slate-800/20 border border-slate-800 p-6 rounded-2xl space-y-2">
                    <h3 className="text-base font-bold text-white">
                      AI Recruiter-Ready Resume Summary
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Replace your existing introductory paragraph or objective with this high-density professional summary tailored specifically for an ATS and recruiter looking for a <span className="font-bold text-indigo-400">{targetRole}</span>.
                    </p>
                  </div>

                  <div className="p-8 bg-[#020617] border border-slate-800 rounded-2xl space-y-6 relative group">
                    <button
                      onClick={() => handleCopy(report.summaryReport.summary, "summary")}
                      className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition-all"
                    >
                      {copiedText === "summary" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>

                    <p className="text-base font-serif leading-relaxed italic text-slate-100 max-w-2xl pr-12">
                      "{report.summaryReport.summary}"
                    </p>

                    <div className="pt-6 border-t border-slate-800/80 flex items-center gap-6 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> ATS Standard Compliant
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> Active Voice Key Phrases
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> tailored for {companyName || "your role"}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 7: COVER LETTER */}
              {activeTab === "cover" && (
                <div className="space-y-6">
                  <div className="bg-slate-800/20 border border-slate-800 p-6 rounded-2xl space-y-2 flex justify-between items-center">
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white">
                        Tailored Cover Letter Draft
                      </h3>
                      <p className="text-xs text-slate-400">
                        Generated by our Executive Writer agent using qualifications from your resume mapping to the target role requirements.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => handleCopy(report.coverLetterReport.coverLetter, "cover")}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shrink-0"
                    >
                      {copiedText === "cover" ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-300" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-8 bg-[#020617] border border-slate-800 rounded-2xl">
                    <div className="max-w-2xl mx-auto space-y-6 text-sm text-slate-200 font-sans leading-relaxed whitespace-pre-wrap">
                      {report.coverLetterReport.coverLetter}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 8: FINAL PRINTABLE REPORT */}
              {activeTab === "final" && (
                <div id="final-printable-report" className="space-y-8 p-6 bg-slate-950 border border-slate-800 rounded-3xl">
                  
                  {/* Header / Meta */}
                  <div className="border-b border-slate-800 pb-6 flex justify-between items-end">
                    <div>
                      <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest block">
                        CareerLens AI Final Executive Report
                      </span>
                      <h2 className="text-2xl font-bold text-white mt-1">
                        Resume Analysis Dashboard Summary
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Created: {new Date().toLocaleDateString()} | Target Role: {targetRole} {companyName ? `at ${companyName}` : ""}
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <div className="text-center bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                        <span className="text-lg font-bold text-white block leading-none">{report.overallScore}</span>
                        <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Overall</span>
                      </div>
                      <div className="text-center bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                        <span className="text-lg font-bold text-white block leading-none">{report.atsScore}</span>
                        <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">ATS</span>
                      </div>
                      <div className="text-center bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                        <span className="text-lg font-bold text-white block leading-none">{report.jobMatchScore}</span>
                        <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Fit</span>
                      </div>
                    </div>
                  </div>

                  {/* Strengths & Weaknesses block */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider block">Strengths</span>
                      <ul className="space-y-1.5">
                        {report.resumeAnalysis.strengths.map((str, idx) => (
                          <li key={idx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-1">
                            <span>•</span> <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-extrabold text-rose-400 uppercase tracking-wider block">Weaknesses</span>
                      <ul className="space-y-1.5">
                        {report.resumeAnalysis.weaknesses.map((weak, idx) => (
                          <li key={idx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-1">
                            <span>•</span> <span>{weak}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Grammar Quick view */}
                  <div className="space-y-2 pt-4 border-t border-slate-900">
                    <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">Grammar Audit Summary</span>
                    <p className="text-xs text-slate-300 font-mono italic">
                      "{report.grammarReport.toneFeedback}" (Grammar score: {report.grammarReport.generalGrammarScore}/100)
                    </p>
                  </div>

                  {/* Skills tags */}
                  <div className="space-y-3 pt-4 border-t border-slate-900">
                    <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">Identified Technical Skills</span>
                    <div className="flex flex-wrap gap-1">
                      {report.skillGapAnalysis.technicalSkills.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[10px] rounded text-slate-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ATS Tips */}
                  <div className="space-y-2 pt-4 border-t border-slate-900">
                    <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider block">Parser Compatibility Heuristics</span>
                    <ul className="space-y-1">
                      {report.atsScoring.improvements.slice(0, 3).map((imp, idx) => (
                        <li key={idx} className="text-xs text-slate-400 flex items-start gap-1">
                          <span className="text-amber-500">•</span> <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cover Letter excerpt */}
                  <div className="space-y-2 pt-4 border-t border-slate-900">
                    <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">Cover Letter Draft Preview</span>
                    <p className="text-[11px] leading-relaxed text-slate-400 font-serif line-clamp-4">
                      {report.coverLetterReport.coverLetter}
                    </p>
                  </div>

                  {/* Final Actions prioritized list */}
                  <div className="space-y-3 pt-4 border-t border-slate-900">
                    <span className="text-xs font-extrabold text-white uppercase tracking-wider block">Priority Execution Items Checklist</span>
                    <div className="space-y-2">
                      {report.actionPlan.highPriority.map((item, idx) => (
                        <div key={idx} className="text-xs text-slate-300 flex items-start gap-2 p-2 bg-rose-500/5 rounded-lg border border-rose-500/10">
                          <span className="text-rose-400 font-bold shrink-0">HIGH:</span>
                          <span>{item}</span>
                        </div>
                      ))}
                      {report.actionPlan.mediumPriority.map((item, idx) => (
                        <div key={idx} className="text-xs text-slate-300 flex items-start gap-2 p-2 bg-amber-500/5 rounded-lg border border-amber-500/10">
                          <span className="text-amber-400 font-bold shrink-0">MED:</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500">
                    <span>Generated natively with CareerLens Multi-Agent Orchestrator</span>
                    <span>Confidential Quality Assessment</span>
                  </div>

                </div>
              )}
            </>
          )}

        </div>
      </main>

    </div>
  );
}
