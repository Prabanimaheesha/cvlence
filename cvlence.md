# Software Requirements Specification (SRS)
## Project Name: CVLens — AI-Powered ATS Resume & Job Matcher

---

## 1. Project Overview
**CVLens** is a privacy-first, AI-powered web application that analyzes a candidate's resume (PDF) against a target Job Description (JD). It provides an objective ATS (Applicant Tracking System) Match Score, identifies missing critical keywords, highlights recruiter red flags, and rewrites weak resume bullet points into high-impact, STAR-method statements tailored to the specific role.

### Key Differentiators
- **Stateless & Privacy-First:** Resumes are processed strictly in memory and never stored in a database.
- **Structured, Actionable Output:** Goes beyond generic feedback by offering one-click copyable bullet-point rewrites.
- **Clean, Modern Dark UI:** Minimalist, distraction-free interface designed for instant clarity and effortless sharing.

---

## 2. Tech Stack & Deployment Architecture

| Layer | Technology | Hosting / Notes |
|---|---|---|
| **Frontend** | React (Vite) + Tailwind CSS + Lucide React | Vercel |
| **Backend** | Python 3.10+ + FastAPI + Uvicorn | Render (Free Tier) |
| **PDF Parsing** | `PyMuPDF` (`fitz`) or `pdfplumber` | Fast, accurate in-memory text extraction |
| **AI Engine** | Google Gemini API (`google-genai` SDK, `gemini-2.5-flash`) | Structured JSON Output (`response_schema`) |
| **State / Storage** | Stateless (No Database Required) | Zero-retention privacy model |

---

## 3. Functional Requirements

### FR-1: Resume Upload & Job Description Input
- Users can upload a single PDF file via **Drag & Drop** or a file picker.
- **Validation:** Accept `.pdf` files only; enforce a maximum file size of **5 MB**.
- Display the uploaded filename, file size, and an option to remove/replace the file.
- Provide a clean textarea for users to paste the **Job Description (JD)** (minimum 50 characters required).
- Include a **"Try Sample CV & JD"** button so first-time visitors (e.g., from LinkedIn) can test the app instantly without uploading their own file.

### FR-2: PDF Text Extraction & Sanitization
- Backend extracts raw text from the uploaded PDF buffer in memory (no disk writes).
- If the PDF is scanned/image-only (extracted text length less than 100 characters), return a clear error message prompting the user to upload a text-selectable PDF.

### FR-3: ATS Match Score & Breakdown
- Display an overall **ATS Match Score (0–100%)** using an animated circular progress ring (color-coded: Red 0–49%, Amber 50–74%, Emerald 75–100%).
- Show 3 sub-score progress bars:
  1. **Keyword & Skills Alignment** (0–100%)
  2. **Experience & Impact** (0–100%)
  3. **ATS Formatting & Readability** (0–100%)
- Provide a 2-sentence executive summary explaining the overall fit.

### FR-4: Keyword Gap Analysis
- Extract key skills from the JD and compare them against the CV.
- Categorize and render them as color-coded pill badges:
  - **Matched Keywords** (Emerald green badges)
  - **Missing Technical / Hard Skills** (Rose red badges)
  - **Missing Soft / Domain Skills** (Amber badges)

### FR-5: AI Bullet-Point Rewriter (STAR / Impact Method)
- Identify **3 to 5 weak or generic bullet points** from the uploaded resume.
- For each bullet point, display:
  - **Original Bullet** (muted styling)
  - **Improved Rewrite** (highlighted, incorporating missing JD keywords and quantifiable placeholders like `[X%]` where appropriate)
  - **Why it works** (1-line explanation)
  - **One-Click Copy Button** (with "Copied!" toast/icon feedback)

### FR-6: Recruiter Red Flags & Quick Wins
- List 3–5 concrete, scannable checks (e.g., missing quantifiable metrics, passive verbs, overly long summary, missing GitHub/LinkedIn links, or formatting risks).
- Each item tagged by severity: `High`, `Medium`, or `Tip`.

### FR-7: Export Results
- Allow users to copy the full analysis summary to clipboard or download it as a clean `.md` (Markdown) report.

---

## 4. Non-Functional Requirements

- **NFR-1 (UI/UX):** Dark-mode-first design (`#09090B` background, `#18181B` cards, subtle `1px` zinc borders, indigo/emerald accents, and optional subtle cursor spotlight glow). Fully responsive on desktop and mobile.
- **NFR-2 (Performance):** End-to-end analysis should complete within 5–12 seconds. Display an engaging multi-step loading state (e.g., *"Extracting resume text..."* -> *"Scanning JD keywords..."* -> *"Generating STAR rewrites..."*).
- **NFR-3 (Error Handling):** Gracefully handle Gemini API rate limits (HTTP 429), invalid PDFs, network timeouts, and Render cold starts with user-friendly messages and a Retry button.
- **NFR-4 (Security & Privacy):** Enable CORS only for allowed frontend origins (`localhost` + Vercel production URL). Store `GEMINI_API_KEY` strictly in `.env` variables. Display a visible *"Your CV is never stored"* privacy badge.

---

## 5. API Specification

### Health Check
- **Endpoint:** `GET /api/health`
- **Response:** `{"status": "ok", "service": "CVLens API"}`

### Analyze Resume
- **Endpoint:** `POST /api/analyze`
- **Content-Type:** `multipart/form-data`
- **Request Fields:**
  - `resume`: PDF file (required)
  - `job_description`: String (required)

- **Response (`200 OK`, `application/json`):**
```json
{
  "overall_score": 78,
  "verdict": "Strong technical foundation for the role, but missing key cloud and testing keywords mentioned in the JD.",
  "sub_scores": {
    "skills_match": 72,
    "experience_impact": 80,
    "ats_formatting": 85
  },
  "keywords": {
    "matched": ["Python", "React", "FastAPI", "Git", "SQL"],
    "missing_technical": ["Docker", "CI/CD", "Unit Testing"],
    "missing_soft": ["Cross-functional Collaboration", "Agile Ceremonies"]
  },
  "bullet_rewrites": [
    {
      "original": "Worked on backend APIs using Python.",
      "improved": "Engineered scalable RESTful APIs using Python and FastAPI, reducing average response latency by [X%] and integrating automated unit tests.",
      "reason": "Adds strong action verb, specific framework, measurable impact, and missing 'unit testing' keyword."
    }
  ],
  "red_flags": [
    {
      "severity": "High",
      "title": "Low Quantifiable Metrics",
      "detail": "Only 1 out of 8 bullet points includes numbers or measurable outcomes."
    },
    {
      "severity": "Tip",
      "title": "Add Relevant Project Links",
      "detail": "Ensure your GitHub repository or live demo links are clickable in the PDF."
    }
  ]
}