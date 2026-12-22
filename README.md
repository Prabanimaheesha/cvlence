<div align="center">

<h1>CVLens — AI-Powered ATS Resume Analyzer</h1>

<p>
  <strong>Privacy-first, dual-mode ATS resume analyzer &amp; recruiter benchmark</strong> — match your CV against any Job Description or benchmark directly against a Target Company &amp; Role with zero data retention.
</p>

<p>
  <img src="https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.10+" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=09090B" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Gemini_AI-google--genai-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini AI" />
  <img src="https://img.shields.io/badge/Privacy--First-Zero_Storage-10B981?style=for-the-badge&logo=shield&logoColor=white" alt="Privacy-First Zero Storage" />
</p>

<p>
  <a href="https://cvlence.vercel.app">
    <img src="https://img.shields.io/badge/Live_Demo-cvlence.vercel.app-6366F1?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo — https://cvlence.vercel.app" />
  </a>
</p>

<p>
  <a href="https://cvlence.vercel.app"><strong>Live Demo</strong></a> &bull;
  <a href="#visual-product-walkthrough">Showcase</a> &bull;
  <a href="#key-features">Features</a> &bull;
  <a href="#system-architecture">Architecture</a> &bull;
  <a href="#tech-stack">Tech Stack</a> &bull;
  <a href="#quick-start-local-setup">Quick Start</a> &bull;
  <a href="#api-reference">API Reference</a>
</p>

<br />

<img
  src="./docs/screenshots/Gemini_Generated_Image_9e2329e31e00860b.jpeg"
  alt="CVLens dark-mode ATS Match Overview dashboard showing an 88% ATS score, executive verdict, and sub-score breakdown"
  width="100%"
/>
<p><sub><em>CVLens dark-mode ATS Match Overview — instant score ring, executive verdict, sub-score breakdown, and one-click Markdown export.</em></sub></p>

</div>

---

## Why CVLens?

Landing software engineering, AI, QA, or project management interviews often comes down to passing both automated Applicant Tracking Systems (ATS) and a 10-second recruiter scan. Generic AI chat feedback is unstructured, hard to apply, and often requires uploading sensitive personal resumes to persistent cloud storage.

**CVLens** solves this with a fast, strictly stateless web app designed for both **active job applications** and **proactive preparation**:

- **Applying to an open role?** Paste the Job Description to uncover missing hard/soft skills, recruiter red flags, and copy-ready STAR bullet rewrites tailored to that posting.
- **Preparing before vacancies open?** Switch to **Target Company & Role** mode to benchmark your CV directly against well-known tech employers—including quick-select presets for **IFS**, **Sysco LABS**, **WSO2**, **Virtusa**, **Infor**, **99x**, and **Google**—calibrated to your target role's engineering/delivery culture and typical ATS criteria.

---

## Dual-Mode Benchmarking

| Dimension | Paste Job Description | Target Company & Role |
| --- | --- | --- |
| **Best For** | Tailoring your CV to an active job posting or internship listing | Preparing your CV ahead of recruitment cycles or career fairs |
| **User Inputs** | PDF resume + pasted Job Description (`>= 50` characters) | PDF resume + Target Company & Target Role (custom or quick-select chips) |
| **AI Evaluation Strategy** | Cross-references exact JD requirements, keywords, and responsibilities against extracted resume text | Benchmarks against the target company's known tech stack, delivery culture, and typical ATS keywords for that role level |
| **Key Output** | ATS score, JD keyword gap breakdown, STAR bullet rewrites, and recruiter red flags | Same structured ATS report with a `Benchmark: Company • Role` report badge & Markdown export |

---

## Key Features

- **ATS Match Overview (`ScoreCard`)** — Animated circular ATS score ring color-coded by fit (`0–49%` Rose, `50–74%` Amber, `75–100%` Emerald), paired with a 2-sentence executive verdict and 3 sub-score progress bars (*Keyword & Skills Alignment*, *Experience & Impact*, and *ATS Formatting & Readability*).
- **Keyword Gap Analysis (`KeywordGap`)** — Color-coded pill breakdown separating **Matched Keywords** (emerald), **Missing Technical / Hard Skills** (rose), and **Missing Soft / Domain Skills** (amber) with overall match coverage.
- **AI Bullet-Point Rewriter (`BulletRewriter`)** — Identifies weak or passive resume bullets and rewrites them using the **STAR / Impact method**, highlighting bracketed metric placeholders (such as `[X%]` and `[N]`) instead of fabricating statistics, complete with a 1-line rationale and one-click **Copy** button.
- **Recruiter Red Flags & Quick Wins (`RedFlagsList`)** — Concrete, severity-sorted (`High`, `Medium`, `Tip`) checks covering quantifiable impact, tooling gaps, links, and formatting—backed by dynamic current-date injection so recent/ongoing project dates are evaluated accurately.
- **One-Click Copy & Markdown (`.md`) Export** — Copy the full structured ATS report to clipboard or download a clean `.md` summary file with one click.
- **Built-In Sample Mode** — Includes an in-memory JavaScript PDF generator (`Try Sample CV & JD` / `Try Sample CV & Benchmark`) so reviewers can test the complete upload, parsing, and AI pipeline immediately.
- **Stateless In-Memory Privacy** — Uploaded PDFs are validated and parsed strictly in RAM with lightweight pure-Python `pypdf`—never written to disk or stored in any database.

---

## Visual Product Walkthrough

### 1. Landing & Paste Job Description Mode
Upload a text-selectable PDF (drag-and-drop or file picker with 4 MB validation), paste any Job Description, or launch an instant demo with **Try Sample CV & JD**.

<img
  src="./docs/screenshots/Gemini_Generated_Image_4b6bc080c221d8da.jpeg"
  alt="CVLens landing screen with PDF drag-and-drop uploader and Paste Job Description mode"
  width="100%"
/>

### 2. Target Company & Role Benchmarking
Toggle to **Target Company & Role** to benchmark your resume without a JD using quick-select company chips (`IFS`, `Sysco LABS`, `WSO2`, `Virtusa`, `Infor`, `99x`, `Google`) and role presets (`AI Engineer Intern`, `Software Engineer Intern`, `QA Intern`, `Project Management Intern`).

<img
  src="./docs/screenshots/Gemini_Generated_Image_4b6bc080c221d8da%20(1).jpeg"
  alt="CVLens Target Company and Role mode with InternCV.pdf uploaded and IFS Project Management Intern selected"
  width="100%"
/>

### 3. Real-Time In-Memory Processing
Multi-step animated loading stepper provides transparent feedback while text is extracted in RAM and benchmarked via Gemini Structured Output.

<img
  src="./docs/screenshots/Gemini_Generated_Image_4b6bc080c221d8da%20(2).jpeg"
  alt="CVLens animated multi-step loading progress while benchmarking for IFS"
  width="100%"
/>

### 4. ATS Score & Executive Verdict
Displays the overall ATS score ring, active `Benchmark:` badge, 2-sentence executive summary, sub-score bars, and report export actions (`Copy Summary` & `Download .md`).

<img
  src="./docs/screenshots/Gemini_Generated_Image_9e2329e31e00860b.jpeg"
  alt="CVLens ATS Match Overview showing 88% score ring, executive verdict, and 3 sub-score bars"
  width="100%"
/>

### 5. Keyword Gap Analysis
Highlights matched skills alongside missing technical and soft/domain skills in scannable, color-coded badges.

<img
  src="./docs/screenshots/Gemini_Generated_Image_9e2329e31e00860b%20(1).jpeg"
  alt="CVLens Keyword Gap Analysis separating Matched Keywords, Missing Technical Skills, and Missing Soft and Domain Skills"
  width="100%"
/>

### 6. STAR Bullet Rewriter & Recruiter Red Flags
Transforms weak resume bullets into copy-ready STAR statements with highlighted metric placeholders (`[N]`, `[X%]`) followed by severity-tagged recruiter red flags and quick wins.

<img
  src="./docs/screenshots/Gemini_Generated_Image_9e2329e31e00860b%20(2).jpeg"
  alt="CVLens STAR Bullet-Point Rewriter with copy button and Recruiter Red Flags and Quick Wins section"
  width="100%"
/>

---

## System Architecture

```mermaid
flowchart TD
    A["User Input<br/>PDF Resume (<= 4 MB) + JD or Target Company & Role"] --> B["React 19 + Vite Frontend<br/>UploadPanel & api.js (Same-Origin /api/analyze)"]
    B --> C["Vercel Unified Routing (vercel.json)<br/>FastAPI Serverless Function (api/index.py -> backend/main.py)"]
    C --> D["In-Memory PDF Parser<br/>pypdf (RAM-only extraction & scanned PDF guard)"]
    D --> E["Gemini AI Analyzer<br/>google-genai SDK (gemini-3.5-flash-lite + live date context)"]
    E --> F["Pydantic Schema Validation<br/>AnalysisResponse (Guaranteed Structured JSON)"]
    F --> G["Dark-Mode ATS Report UI<br/>ScoreCard, KeywordGap, BulletRewriter, RedFlagsList & .md Export"]
```

---

## Tech Stack

| Layer | Technologies | Purpose |
| --- | --- | --- |
| **Frontend** | React 19, Vite 6, Lucide React | Responsive SPA, fast HMR & builds, crisp vector iconography |
| **Styling & UI** | Tailwind CSS 4 (`@tailwindcss/vite`), Inter, JetBrains Mono | Obsidian dark-mode design (`#09090B` / `#18181B`), cursor spotlight glow |
| **Backend** | Python 3.10+, FastAPI, Uvicorn (local dev), Pydantic v2, `python-multipart`, `python-dotenv` | Async REST API, strict request/response validation, CORS & env config |
| **AI & Parsing** | Google Gemini API (`google-genai`, default `gemini-3.5-flash-lite`), `pypdf` | Structured JSON output (`response_schema`), lightweight in-memory PDF extraction |
| **Deployment** | Vercel (Static SPA + Python Serverless Functions) | Unified single-project hosting at [cvlence.vercel.app](https://cvlence.vercel.app) |

---

## Project Structure

```text
cvlence/
├── .gitignore
├── README.md
├── cvlence.md                        # Software Requirements Specification (SRS)
├── requirements.txt                  # Slim Vercel serverless runtime dependencies
├── vercel.json                       # Unified SPA + FastAPI serverless rewrites & limits
├── api/
│   └── index.py                      # Vercel Python Serverless entrypoint exporting FastAPI app
├── backend/
│   ├── .env.example                  # Environment variable template
│   ├── main.py                       # FastAPI app, CORS, /health, /api/health & /api/analyze
│   ├── requirements.txt              # Local backend dependencies (includes uvicorn)
│   ├── schemas.py                    # Pydantic v2 models (AnalysisResponse, HealthResponse)
│   └── services/
│       ├── __init__.py
│       ├── gemini_analyzer.py        # Dual-mode Gemini Structured Output engine
│       └── pdf_parser.py             # In-memory pypdf extraction & validation
├── docs/
│   └── screenshots/                  # Application UI walkthrough screenshots
└── frontend/
    ├── .env.example                  # Optional frontend API base URL override
    ├── index.html
    ├── package.json
    ├── vite.config.js                # React/Tailwind plugins + local /api dev proxy
    └── src/
        ├── App.jsx                   # Main workflow, spotlight effect, export actions
        ├── index.css                 # Tailwind v4 theme, animations & spotlight styles
        ├── main.jsx
        ├── components/
        │   ├── BulletRewriter.jsx    # Before/After STAR cards + copy feedback
        │   ├── KeywordGap.jsx        # Matched & missing technical/soft skill badges
        │   ├── LoadingStepper.jsx    # Multi-step animated progress indicator
        │   ├── Navbar.jsx            # Branding + "Your CV is never stored" badge
        │   ├── RedFlagsList.jsx      # Severity-tagged recruiter checks
        │   ├── ScoreCard.jsx         # Animated circular ATS ring + 3 sub-score bars
        │   └── UploadPanel.jsx       # PDF dropzone + segmented JD / Company-Role tabs
        ├── services/
        │   └── api.js                # Relative /api client with timeout & typed ApiError mapping
        └── utils/
            ├── exportReport.js       # Clipboard summary & Markdown (.md) exporter
            └── sampleData.js         # Pure-JS in-memory sample PDF & JD generator
```

---

## API Reference

| Method & Endpoint | Content-Type | Request Fields / Parameters | Success Response |
| --- | --- | --- | --- |
| `GET /health` & `GET /api/health` | — | None | `200 OK` — `{"status": "ok", "service": "CVLens API"}` |
| `POST /api/analyze` | `multipart/form-data` | `resume` (PDF file, required, max 4 MB) + **either** `job_description` (min 50 chars) **or** both `target_company` & `target_role` (2–120 chars each) | `200 OK` — Structured `AnalysisResponse` JSON |

### Validation & Error Status Codes

| Status | Cause |
| --- | --- |
| `400 Bad Request` | Non-PDF file uploaded or empty file buffer |
| `413 Content Too Large` | Uploaded PDF exceeds the 4 MB in-memory limit |
| `422 Unprocessable Content` | Scanned/image-only PDF (`< 100` extracted characters), corrupted/encrypted PDF, JD `< 50` chars, or missing target company/role |
| `429 Too Many Requests` | Gemini API rate limit / quota reached |
| `502 Bad Gateway` | Upstream Gemini API or structured schema validation failure |
| `503 Service Unavailable` | Missing or unauthorized `GEMINI_API_KEY` |
| `504 Gateway Timeout` | Gemini analysis exceeded the 45-second backend timeout |

<details>
<summary><strong>View Sample <code>POST /api/analyze</code> JSON Response</strong></summary>

```json
{
  "overall_score": 88,
  "verdict": "Strong foundation for the Project Management Intern role at IFS with Agile methodology and software coordination strengths. Main gap is explicit enterprise tooling and large-scale resource allocation metrics.",
  "sub_scores": {
    "skills_match": 90,
    "experience_impact": 85,
    "ats_formatting": 89
  },
  "keywords": {
    "matched": ["Agile Methodology", "Scrum Framework", "SDLC", "GitHub"],
    "missing_technical": ["Jira", "Confluence", "Risk Management"],
    "missing_soft": ["Cross-Functional Leadership", "Vendor Management"]
  },
  "bullet_rewrites": [
    {
      "original": "Led project lifecycle activities, requirements analysis, UML design, testing, and documentation for a student accommodation platform.",
      "improved": "Directed end-to-end SDLC lifecycle activities, requirements analysis, and UML design for a student accommodation platform across [N] sprint cycles, reducing documentation turnaround time by [X%].",
      "reason": "Replaces passive phrasing with stronger leadership ownership and quantifiable sprint impact."
    }
  ],
  "red_flags": [
    {
      "severity": "Medium",
      "title": "Missing Enterprise Project Tools (Jira/Confluence)",
      "detail": "Explicitly listing Jira and Confluence improves ATS matching for enterprise roles."
    },
    {
      "severity": "Tip",
      "title": "Quantify Project Scale",
      "detail": "Include team sizes, sprint counts, or user metrics managed during academic projects."
    }
  ]
}
```

</details>

---

## Quick Start (Local Setup)

### Prerequisites
- **Python 3.10+** (verified on Python 3.11)
- **Node.js 18+** & **npm**
- A **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository
```powershell
git clone https://github.com/Prabanimaheesha/cvlence.git
cd cvlence
```

### 2. Configure & Run the Backend (Windows PowerShell)
Copy the environment template and add your Gemini API key:
```powershell
cd backend
Copy-Item .env.example .env
```

Edit `backend/.env` based on [`backend/.env.example`](./backend/.env.example):
```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Create the virtual environment, install dependencies, and start FastAPI:
```powershell
python -m venv venv
.\venv\Scripts\pip.exe install -r requirements.txt
.\venv\Scripts\uvicorn.exe main:app --reload
```

<details>
<summary><strong>macOS / Linux Backend Setup Commands</strong></summary>

```bash
cd backend
cp .env.example .env
# Add your GEMINI_API_KEY to backend/.env

python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

</details>

Verify the backend is running at `http://127.0.0.1:8000/api/health` (or explore Swagger docs at `http://127.0.0.1:8000/docs`).

### 3. Run the Frontend
Open a second terminal from the repository root:
```powershell
cd frontend
npm install
npm run dev
```

> The frontend uses relative `/api/...` routes by default (proxied to `http://127.0.0.1:8000` by Vite locally and served same-origin on Vercel). Copy `frontend/.env.example` to `frontend/.env` only if you want to override `VITE_API_BASE_URL`.

Open **`http://127.0.0.1:5173`** in your browser and click **Try Sample CV & JD** (or **Try Sample CV & Benchmark**) to run your first analysis!

---

## Privacy & Security

> [!NOTE]
> **Zero-Retention Architecture:** CVLens is completely stateless and uses **no database or file storage**. Uploaded PDFs are read with a strict 4 MB in-memory cap (`resume.read(MAX_PDF_SIZE_BYTES + 1)`), parsed directly from RAM via `pypdf.PdfReader(io.BytesIO(pdf_bytes))`, and discarded as soon as the request completes. API secrets are isolated in gitignored `.env` files (and Vercel Environment Variables in production), CORS is restricted to configured frontend origins, and resume/JD payloads are delimited against prompt injection.

---

## Roadmap

- [x] **Phase 1:** Core FastAPI backend, Pydantic v2 response schemas, and in-memory PDF parser
- [x] **Phase 2:** Google Gemini Structured JSON Output engine (`POST /api/analyze`) with resilient error handling
- [x] **Phase 3:** Dark-mode React + Vite + Tailwind CSS v4 frontend, animated ATS score ring, keyword gaps, STAR rewriter, red flags, and Markdown export
- [x] **Phase 4:** Dual-mode **Target Company & Role** benchmarking with company/role presets and dynamic current-date prompt awareness
- [x] **Phase 5:** Live production deployment on Vercel (unified React/Vite frontend + FastAPI Python Serverless Functions) — [cvlence.vercel.app](https://cvlence.vercel.app)

---

<div align="center">

### Author

Built by **Prabani Dissanayake**

<p>
  <a href="https://github.com/Prabanimaheesha">
    <img src="https://img.shields.io/badge/GitHub-Prabanimaheesha-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/prabani-dissanayake">
    <img src="https://img.shields.io/badge/LinkedIn-Prabani_Dissanayake-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

</div>
