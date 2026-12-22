import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  RefreshCw,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB (safe under Vercel's 4.5 MB request cap)
const MIN_JD_CHARS = 50;
const MIN_TARGET_CHARS = 2;

const COMPANY_PRESETS = [
  "IFS",
  "Sysco LABS",
  "WSO2",
  "Virtusa",
  "Infor",
  "99x",
  "Google",
];

const ROLE_PRESETS = [
  "AI Engineer Intern",
  "Software Engineer Intern",
  "QA Intern",
  "Project Management Intern",
];

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function UploadPanel({
  resumeFile,
  analysisMode,
  jobDescription,
  targetCompany,
  targetRole,
  onModeChange,
  onFileChange,
  onJobDescriptionChange,
  onTargetCompanyChange,
  onTargetRoleChange,
  onLoadSample,
  onAnalyze,
  isLoading,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState("");

  const trimmedJdLength = jobDescription.trim().length;
  const isJdValid = trimmedJdLength >= MIN_JD_CHARS;
  const trimmedCompany = targetCompany.trim();
  const trimmedRole = targetRole.trim();
  const isCompanyValid =
    trimmedCompany.length >= MIN_TARGET_CHARS &&
    trimmedRole.length >= MIN_TARGET_CHARS;

  const isTargetValid = analysisMode === "company" ? isCompanyValid : isJdValid;
  const canAnalyze = Boolean(resumeFile) && isTargetValid && !isLoading;

  const validateAndSelectFile = (file) => {
    setFileError("");
    if (!file) return;

    const isPdfExtension = file.name.toLowerCase().endsWith(".pdf");
    const isPdfMime =
      !file.type ||
      file.type === "application/pdf" ||
      file.type === "application/x-pdf" ||
      file.type === "application/octet-stream";

    if (!isPdfExtension || !isPdfMime) {
      setFileError("Only PDF files (.pdf) are supported.");
      return;
    }

    if (file.size === 0) {
      setFileError("This PDF file is empty. Please choose a valid resume.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError("File exceeds the 4 MB limit. Please upload a smaller PDF.");
      return;
    }

    onFileChange(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    validateAndSelectFile(droppedFile);
  };

  const handleFileInputChange = (event) => {
    const selectedFile = event.target.files?.[0];
    validateAndSelectFile(selectedFile);
    event.target.value = "";
  };

  const handleRemoveFile = () => {
    setFileError("");
    onFileChange(null);
  };

  const handleTrySample = () => {
    setFileError("");
    onLoadSample();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canAnalyze) return;
    onAnalyze();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-medium text-zinc-200">
            Upload your resume &amp; choose how to benchmark
          </h2>
          <p className="text-xs text-zinc-500">
            Match against a specific Job Description or benchmark against a Target Company &amp; Role.
          </p>
        </div>

        <button
          type="button"
          onClick={handleTrySample}
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-medium text-indigo-300 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-indigo-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          {analysisMode === "company"
            ? "Try Sample CV & Benchmark"
            : "Try Sample CV & JD"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* PDF Upload Card */}
        <div className="flex flex-col rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-5 shadow-lg shadow-black/20 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              1. Resume PDF
            </label>
            <span className="font-mono text-[11px] text-zinc-500">
              PDF only &middot; Max 4 MB
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileInputChange}
            className="hidden"
          />

          {!resumeFile ? (
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragEnter={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                setIsDragging(false);
              }}
              onDrop={handleDrop}
              className={`group flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-all duration-200 ${
                isDragging
                  ? "border-indigo-400 bg-indigo-500/10"
                  : "border-zinc-700/80 bg-zinc-950/40 hover:border-indigo-500/60 hover:bg-zinc-900/60"
              }`}
            >
              <div
                className={`mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                  isDragging
                    ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-300"
                    : "border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:border-indigo-500/30 group-hover:text-indigo-400"
                }`}
              >
                <UploadCloud className="h-6 w-6" />
              </div>

              <p className="text-sm font-medium text-zinc-200">
                Drop your resume PDF here
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                or{" "}
                <span className="text-indigo-400 underline-offset-2 group-hover:underline">
                  browse files
                </span>{" "}
                from your device
              </p>
              <p className="mt-4 text-[11px] text-zinc-600">
                Text-selectable PDFs recommended (scanned images cannot be parsed)
              </p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="text-[11px] font-medium text-emerald-400">
                      Ready to analyze
                    </span>
                  </div>
                  <p
                    className="mt-1 truncate text-sm font-medium text-zinc-100"
                    title={resumeFile.name}
                  >
                    {resumeFile.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-400">
                    {formatFileSize(resumeFile.size)} &middot; PDF Document
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-zinc-800/80 pt-3.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800 disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-zinc-400" />
                  Replace
                </button>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          )}

          {fileError && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
              <span>{fileError}</span>
            </div>
          )}
        </div>

        {/* Right Panel: Segmented Toggle (JD vs Target Company & Role) */}
        <div className="flex flex-col rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-5 shadow-lg shadow-black/20 lg:col-span-7">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              2. Target Benchmark
            </span>

            {/* Segmented Mode Control */}
            <div
              role="tablist"
              aria-label="Analysis mode"
              className="grid grid-cols-2 rounded-xl border border-zinc-800 bg-zinc-950/80 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={analysisMode === "jd"}
                disabled={isLoading}
                onClick={() => onModeChange("jd")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  analysisMode === "jd"
                    ? "bg-indigo-500/20 text-indigo-200 shadow-sm ring-1 ring-indigo-500/40"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Paste Job Description</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={analysisMode === "company"}
                disabled={isLoading}
                onClick={() => onModeChange("company")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  analysisMode === "company"
                    ? "bg-indigo-500/20 text-indigo-200 shadow-sm ring-1 ring-indigo-500/40"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>Target Company &amp; Role</span>
              </button>
            </div>
          </div>

          {analysisMode === "jd" ? (
            <div className="flex flex-1 flex-col">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="job-description-input"
                  className="text-xs font-medium text-zinc-300"
                >
                  Job Description
                </label>
                <div className="flex items-center gap-3">
                  {jobDescription.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onJobDescriptionChange("")}
                      className="text-[11px] font-medium text-zinc-500 transition hover:text-zinc-300"
                    >
                      Clear
                    </button>
                  )}
                  <span
                    className={`font-mono text-[11px] ${
                      isJdValid
                        ? "text-emerald-400"
                        : trimmedJdLength > 0
                          ? "text-amber-400"
                          : "text-zinc-500"
                    }`}
                  >
                    {trimmedJdLength} / {MIN_JD_CHARS} min chars
                  </span>
                </div>
              </div>

              <textarea
                id="job-description-input"
                value={jobDescription}
                onChange={(e) => onJobDescriptionChange(e.target.value)}
                disabled={isLoading}
                rows={8}
                placeholder="Paste the full Job Description here (responsibilities, required skills, tech stack, and qualifications)..."
                className="w-full flex-1 resize-y rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm leading-relaxed text-zinc-100 placeholder-zinc-600 transition focus:border-indigo-500/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
              />

              <p className="mt-2.5 text-[11px] text-zinc-500">
                Tip: Including requirements &amp; responsibilities produces sharper keyword matching.
              </p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between space-y-5">
              {/* Target Company Input + Chips */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="target-company-input"
                    className="flex items-center gap-1.5 text-xs font-medium text-zinc-300"
                  >
                    <Building2 className="h-3.5 w-3.5 text-indigo-400" />
                    Target Company
                  </label>
                  {targetCompany && (
                    <button
                      type="button"
                      onClick={() => onTargetCompanyChange("")}
                      className="text-[11px] font-medium text-zinc-500 transition hover:text-zinc-300"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <input
                  id="target-company-input"
                  type="text"
                  value={targetCompany}
                  onChange={(e) => onTargetCompanyChange(e.target.value)}
                  disabled={isLoading}
                  maxLength={120}
                  placeholder="Enter a company name (e.g., IFS, WSO2, Google)..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition focus:border-indigo-500/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
                />

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {COMPANY_PRESETS.map((company) => {
                    const isSelected =
                      trimmedCompany.toLowerCase() === company.toLowerCase();
                    return (
                      <button
                        key={company}
                        type="button"
                        disabled={isLoading}
                        onClick={() => onTargetCompanyChange(company)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                          isSelected
                            ? "border-indigo-400/60 bg-indigo-500/20 text-indigo-200 shadow-[0_0_16px_-6px_rgba(99,102,241,0.75)]"
                            : "border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-200"
                        }`}
                      >
                        {company}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Role Input + Chips */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="target-role-input"
                    className="flex items-center gap-1.5 text-xs font-medium text-zinc-300"
                  >
                    <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
                    Target Role
                  </label>
                  {targetRole && (
                    <button
                      type="button"
                      onClick={() => onTargetRoleChange("")}
                      className="text-[11px] font-medium text-zinc-500 transition hover:text-zinc-300"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <input
                  id="target-role-input"
                  type="text"
                  value={targetRole}
                  onChange={(e) => onTargetRoleChange(e.target.value)}
                  disabled={isLoading}
                  maxLength={120}
                  placeholder="Enter a role title (e.g., AI Engineer Intern, Software Engineer)..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition focus:border-indigo-500/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
                />

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {ROLE_PRESETS.map((role) => {
                    const isSelected =
                      trimmedRole.toLowerCase() === role.toLowerCase();
                    return (
                      <button
                        key={role}
                        type="button"
                        disabled={isLoading}
                        onClick={() => onTargetRoleChange(role)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                          isSelected
                            ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 shadow-[0_0_16px_-6px_rgba(16,185,129,0.7)]"
                            : "border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-200"
                        }`}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-[11px] text-zinc-500">
                No JD? CVLens benchmarks your CV against that company&apos;s known tech stack,
                engineering culture, and typical ATS keywords for the role.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Submit Bar */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-[#18181B]/70 px-5 py-4 sm:flex-row">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          {!resumeFile ? (
            <span>Upload a PDF resume to get started.</span>
          ) : analysisMode === "company" ? (
            !isCompanyValid ? (
              <span>
                Select or enter both a{" "}
                <span className="text-zinc-200">Target Company</span> and{" "}
                <span className="text-zinc-200">Target Role</span> to benchmark.
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Ready to benchmark for{" "}
                  <strong className="font-semibold text-zinc-100">
                    {trimmedCompany} &bull; {trimmedRole}
                  </strong>
                </span>
              </span>
            )
          ) : !isJdValid ? (
            <span>
              Add at least{" "}
              <span className="font-mono text-amber-400">
                {MIN_JD_CHARS - trimmedJdLength}
              </span>{" "}
              more characters to the job description.
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Resume and job description ready for ATS analysis.
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={!canAnalyze}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500 disabled:shadow-none sm:w-auto"
        >
          <span>{analysisMode === "company" ? "Benchmark CV" : "Analyze Match"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
