# 🔍 CareerLens AI — Multi-Agent Resume Auditor & Tailoring Engine

CareerLens AI is an advanced, high-density professional resume auditor and optimization dashboard. Powered by a specialized multi-agent orchestrator utilizing Google's Gemini models via the official `@google/genai` SDK, it breaks down, analyzes, proofreads, formats, and tailors candidate resumes with recruiter-level precision.

The application is structured as a full-stack system combining a high-performance Express server acting as an API proxy and host for the AI agents, and a React 19 single-page application (SPA) styled with Tailwind CSS 4 and fluid Motion animations.

---

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4, Vite, Motion (by `motion/react`), Lucide React
- **Backend**: Node.js, Express, `tsx` (TypeScript Execute), `esbuild` (high-speed production bundler)
- **AI Core**: Google Gemini (`gemini-2.5-flash`) via the modern `@google/genai` TypeScript SDK

---

## 🛠️ Prerequisites

Ensure you have the following installed on your local machine:
1. **Node.js**: v18.0.0 or higher
2. **npm**: v9.0.0 or higher (typically bundles with Node.js)
3. **Gemini API Key**: A valid developer key from [Google AI Studio](https://aistudio.google.com/)

---

## 📦 Local Installation & Setup

Follow these simple, step-by-step instructions to get the project running locally:

### 1. Get the Code
If you exported the project as a ZIP archive, extract it to a directory of your choice. If you exported it to a GitHub repository, clone it:
```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies
Install the required packages defined in `package.json`:
```bash
npm install
```

### 3. Configure Environment Variables
Copy the provided `.env.example` file to create your own local `.env` file:
```bash
cp .env.example .env
```

Open the newly created `.env` file in your favorite text editor and paste your **Gemini API Key**:
```env
# .env
GEMINI_API_KEY="your-actual-api-key-here"
APP_URL="http://localhost:3000"
```
> ⚠️ **Important**: Do not commit your actual `.env` file or your Gemini API key to public source control. It is already added to `.gitignore` to keep it safe.

---

## 💻 Running the Application

### ⚙️ Development Mode (With Hot Reloading)
To launch the application in development mode with active server and hot-reloading frontend middleware:
```bash
npm run dev
```
Once the dev server starts, open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

### 📦 Production Build & Execution
To verify that the application compiles correctly and run it in a production-ready containerized simulation:

1. **Build the Assets**:
   This compiles the React frontend to static files inside `dist/` and bundles the Express `server.ts` into a self-contained ES Module at `dist/server.js`.
   ```bash
   npm run build
   ```

2. **Start the Production Server**:
   ```bash
   npm run start
   ```
   Open your browser at **[http://localhost:3000](http://localhost:3000)** to experience the full-speed compiled build.

---

## 📋 Available npm Scripts

Below is an overview of the commands defined in `package.json`:

| Command | Action | Explanation |
| :--- | :--- | :--- |
| `npm run dev` | Runs `tsx server.ts` | Launches the server and boots Vite as a development middleware on port `3000`. |
| `npm run build` | Compiles client & bundles server | Builds production-optimized React assets and bundles `server.ts` to `dist/server.js` using `esbuild`. |
| `npm run start` | Runs Node production script | Serves the statically built frontend and endpoints from `dist/server.js`. |
| `npm run lint` | Runs `tsc --noEmit` | Validates TypeScript syntax, type safety, and configurations across the project. |
| `npm run clean` | Deletes generated builds | Removes the `dist/` compilation artifacts to ensure a fresh, clean environment. |

---

## 🤖 Multi-Agent Architecture Overview

The backend orchestrates **11 highly specialized agents** sequentially or in parallel depending on the analytical stage:

1. **Resume Parser Agent**: Extracts, cleans, and structures raw text or PDF uploads.
2. **Executive Summary Agent**: Generates recruiter-ready elevator pitches.
3. **Section Checker Agent**: Evaluates the presence of standard formatting categories (e.g., Contact, Experience).
4. **Grammar Agent**: Proofreads writing, fixes syntax errors, and flags passive phrasing.
5. **Resume Analysis Agent**: Identifies overall strengths, structural flaws, and readability.
6. **Formatting Agent**: Audits margins, fonts, visual consistency, and section layout.
7. **ATS Screener Agent**: Evaluates parsing compatibility (unwanted columns, non-standard layouts, charts).
8. **Skill Gap Agent**: Cross-references present skills with industry expectations for the target role.
9. **Job Match Agent**: Scores semantic alignment against target responsibilities.
10. **Achievement Agent**: Translates passive job descriptions to dynamic STAR / Google XYZ formula-style bullet points.
11. **Cover Letter Agent**: Crafts a matching, highly personalized cover letter draft.

---

## 🎙️ Demo Script

A complete 3–4 minute spoken demonstration script, with timestamps and stage cues matching this project's multi-agent flow, is available in the root folder:
👉 **[DEMO_SCRIPT.txt](./DEMO_SCRIPT.txt)**

