import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { orchestrateAnalysis } from "./server/agents/orchestrator.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

// Set up JSON body parser with increased limit to support base64 resume uploads
app.use(express.json({ limit: "15mb" }));

// Route to check if GEMINI_API_KEY is configured
app.get("/api/config", (req, res) => {
  res.json({
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// Express route for analyzing resumes
app.post("/api/analyze", async (req, res) => {
  try {
    const { resumeText, pdfBase64, jobDescription, companyName, targetRole } = req.body;
    
    if (!resumeText && !pdfBase64) {
      return res.status(400).json({ success: false, error: "Please provide either raw resume text or a PDF upload." });
    }
    
    if (!targetRole) {
      return res.status(400).json({ success: false, error: "Please specify a target job role." });
    }

    console.log(`[Orchestrator] Starting analysis for role: "${targetRole}"...`);
    const report = await orchestrateAnalysis({
      resumeText,
      pdfBase64,
      jobDescription,
      companyName,
      targetRole,
    });

    console.log("[Orchestrator] Analysis complete!");
    res.json({ success: true, report });
  } catch (err: any) {
    console.error("[Orchestrator Error]", err);
    res.status(500).json({ success: false, error: err.message || "An error occurred during resume analysis." });
  }
});

// Serve frontend application
const isProd = process.env.NODE_ENV === "production";

if (isProd) {
  // In production, serve the compiled assets directly
  const distPath = path.resolve(__dirname, "dist");
  app.use(express.static(distPath));
  
  // Fallback for single page applications
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
} else {
  // In development, integrate Vite dev server as a middleware
  console.log("[Vite] Initializing development server middleware...");
  const { createServer } = await import("vite");
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  
  app.use(vite.middlewares);
}

// Start listening on port 3000
app.listen(port, "0.0.0.0", () => {
  console.log(`[Server] CareerLens AI is running on http://0.0.0.0:${port} (Env: ${process.env.NODE_ENV || "development"})`);
});
