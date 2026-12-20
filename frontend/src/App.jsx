import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Building2,
  Check,
  Copy,
  Download,
  FileText,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import BulletRewriter from "./components/BulletRewriter.jsx";
import KeywordGap from "./components/KeywordGap.jsx";
import LoadingStepper from "./components/LoadingStepper.jsx";
import Navbar from "./components/Navbar.jsx";
import RedFlagsList from "./components/RedFlagsList.jsx";
import ScoreCard from "./components/ScoreCard.jsx";
import UploadPanel from "./components/UploadPanel.jsx";
import { analyzeResume, ApiError } from "./services/api.js";
import {
  buildMarkdownReport,
  downloadMarkdownReport,
} from "./utils/exportReport.js";
import {
  createSamplePdfFile,
  SAMPLE_JOB_DESCRIPTION,
} from "./utils/sampleData.js";

export default function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [analysisMode, setAnalysisMode] = useState("jd"); // "jd" | "company"
  const [jobDescription, setJobDescription] = useState("");
  const [targetCompany, setTargetCompany] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [activeBenchmark, setActiveBenchmark] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  const spotlightFrameRef = useRef(null);

  // Smooth cursor spotlight glow without causing React re-renders
  useEffect(() => {
    const handlePointerMove = (event) => {
      if (spotlightFrameRef.current) return;
      const { clientX, clientY } = event;
      spotlightFrameRef.current = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--spotlight-x", `${clientX}px`);
        document.documentElement.style.setProperty("--spotlight-y", `${clientY}px`);
        spotlightFrameRef.current = null;
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (spotlightFrameRef.current) {
        cancelAnimationFrame(spotlightFrameRef.current);
      }
    };
  }, []);

  const isInputReady =
    Boolean(resumeFile) &&
    (analysisMode === "company"
      ? targetCompany.trim().length >= 2 && targetRole.trim().length >= 2
      : jobDescription.trim().length >= 50);

  const handleLoadSample = () => {
    const samplePdf = createSamplePdfFile();
    setResumeFile(samplePdf);
    if (analysisMode === "company") {
      setTargetCompany("IFS");
      setTargetRole("AI Engineer Intern");
    } else {
      setJobDescription(SAMPLE_JOB_DESCRIPTION);
    }
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!isInputReady) return;

    const benchmarkSnapshot =
      analysisMode === "company"
        ? {
            company: targetCompany.trim(),
            role: targetRole.trim(),
          }
        : null;

    setActiveBenchmark(benchmarkSnapshot);
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const data = await analyzeResume({
        resumeFile,
        mode: analysisMode,
        jobDescription,
        targetCompany,
        targetRole,
      });
      setAnalysisResult(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err);
      } else {
        setError(
          new ApiError(
            err?.message || "Unexpected error while analyzing your resume.",
            { retryable: true }
          )
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
    setSummaryCopied(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopySummary = async () => {
    if (!analysisResult) return;
    const markdown = buildMarkdownReport(
      analysisResult,
      resumeFile?.name,
      activeBenchmark
    );
    try {
      await navigator.clipboard.writeText(markdown);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = markdown;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setSummaryCopied(true);
    setTimeout(() => setSummaryCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    if (!analysisResult) return;
    downloadMarkdownReport(analysisResult, resumeFile?.name, activeBenchmark);
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-zinc-100">
      {/* Ambient background grid + top glow + cursor spotlight */}
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none fixed inset-0 z-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(99,102,241,0.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="cursor-spotlight pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar hasResult={Boolean(analysisResult)} onReset={handleReset} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          {/* Error Banner */}
          {error && !isLoading && (
            <div
              role="alert"
              className="animate-fade-in-up mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 sm:flex-row sm:items-center sm:px-5"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/15 text-rose-400">
                  <AlertTriangle className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-rose-200">
                    {error.code === "rate_limit"
                      ? "Rate Limit Reached"
                      : error.code === "network"
                        ? "Backend Connection Error"
                        : error.code === "timeout"
                          ? "Request Timed Out"
                          : "Unable to Complete Analysis"}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-rose-200/85 sm:text-sm">
                    {error.message}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {error.retryable && isInputReady && (
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/20 px-3.5 py-2 text-xs font-semibold text-rose-100 transition hover:bg-rose-500/30"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="rounded-lg border border-zinc-700/80 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-zinc-800"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="py-6 sm:py-10">
              <LoadingStepper
                filename={resumeFile?.name}
                benchmark={activeBenchmark}
              />
            </div>
          ) : analysisResult ? (
            /* Results Dashboard */
            <div className="space-y-6">
              {/* Report Action Header */}
              <div className="animate-fade-in-up flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                        ATS Analysis Report
                      </p>
                      {activeBenchmark?.company && activeBenchmark?.role && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                          <Building2 className="h-3 w-3 text-indigo-400" />
                          <span>
                            Benchmark: {activeBenchmark.company} &bull;{" "}
                            {activeBenchmark.role}
                          </span>
                        </span>
                      )}
                    </div>
                    <h1
                      className="mt-0.5 truncate text-base font-semibold text-zinc-100 sm:text-lg"
                      title={resumeFile?.name}
                    >
                      {resumeFile?.name || "Uploaded Resume.pdf"}
                    </h1>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                      summaryCopied
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-zinc-700/80 bg-zinc-900 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800"
                    }`}
                  >
                    {summaryCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied Summary!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-zinc-400" />
                        Copy Summary
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-medium text-indigo-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/25"
                  >
                    <Download className="h-3.5 w-3.5 text-indigo-300" />
                    Download .md
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs font-medium text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Edit Inputs
                  </button>
                </div>
              </div>

              <ScoreCard
                overallScore={analysisResult.overall_score}
                verdict={analysisResult.verdict}
                subScores={analysisResult.sub_scores}
              />

              <KeywordGap keywords={analysisResult.keywords} />

              <BulletRewriter rewrites={analysisResult.bullet_rewrites} />

              <RedFlagsList redFlags={analysisResult.red_flags} />
            </div>
          ) : (
            /* Landing & Upload View */
            <div className="space-y-10">
              <section className="mx-auto max-w-3xl text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  AI-Powered ATS Resume &amp; Job Matcher
                </div>

                <h1 className="mt-5 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
                  See your resume through an ATS &amp; recruiter&apos;s lens.
                </h1>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Upload your PDF resume and match it against a pasted Job Description or
                  benchmark directly against a Target Company &amp; Role for an objective ATS
                  score, keyword gaps, red flags, and STAR bullet rewrites.
                </p>
              </section>

              <UploadPanel
                resumeFile={resumeFile}
                analysisMode={analysisMode}
                jobDescription={jobDescription}
                targetCompany={targetCompany}
                targetRole={targetRole}
                onModeChange={(mode) => {
                  setAnalysisMode(mode);
                  setError(null);
                }}
                onFileChange={setResumeFile}
                onJobDescriptionChange={setJobDescription}
                onTargetCompanyChange={setTargetCompany}
                onTargetRoleChange={setTargetRole}
                onLoadSample={handleLoadSample}
                onAnalyze={handleAnalyze}
                isLoading={isLoading}
              />
            </div>
          )}
        </main>

        <footer className="border-t border-zinc-900/90 py-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
            <span>CVLens &middot; Stateless &amp; privacy-first ATS analysis</span>
            <span>Resumes are processed strictly in memory and discarded immediately.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
