import { useEffect, useState } from "react";
import { Building2, Check, Loader2, ShieldCheck, Sparkles } from "lucide-react";

export default function LoadingStepper({ filename, benchmark = null }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      label: "Extracting resume text in memory",
      detail: "Parsing PDF structure strictly in RAM with zero disk storage",
    },
    benchmark?.company
      ? {
          label: `Benchmarking against ${benchmark.company} ATS criteria`,
          detail: `Mapping ${benchmark.company}'s typical tech stack & expectations for ${benchmark.role}`,
        }
      : {
          label: "Scanning job description keywords",
          detail: "Cross-referencing technical stack, soft skills, and domain terms",
        },
    {
      label: "Scoring ATS alignment & recruiter signals",
      detail: "Evaluating experience impact, formatting, and potential red flags",
    },
    {
      label: "Generating STAR-method bullet rewrites",
      detail: "Crafting high-impact rewrites tailored to this specific target",
    },
  ];

  useEffect(() => {
    const timers = [
      setTimeout(() => setActiveStep(1), 1200),
      setTimeout(() => setActiveStep(2), 2700),
      setTimeout(() => setActiveStep(3), 4500),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const progressPercent = Math.min(((activeStep + 1) / steps.length) * 92, 94);

  return (
    <div className="animate-fade-in-up mx-auto max-w-2xl rounded-2xl border border-zinc-800/90 bg-[#18181B]/95 p-6 shadow-2xl shadow-black/40 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-300">
              <Sparkles className="h-3 w-3 text-indigo-400" />
              AI Analysis in Progress
            </div>
            {benchmark?.company && benchmark?.role && (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                <Building2 className="h-3 w-3 text-indigo-400" />
                <span>
                  {benchmark.company} &bull; {benchmark.role}
                </span>
              </div>
            )}
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-zinc-100">
            {benchmark?.company
              ? `Benchmarking for ${benchmark.company}...`
              : "Analyzing your resume fit..."}
          </h2>
          {filename && (
            <p className="mt-1 font-mono text-xs text-zinc-400">{filename}</p>
          )}
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10">
          <Loader2 className="h-5 w-5 animate-spin text-indigo-400" />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400 transition-all duration-700 ease-out"
          style={{ width: `${progressPercent}%` }}
        >
          <div className="animate-shimmer absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        </div>
      </div>

      {/* Multi-step checklist */}
      <ol className="mt-6 space-y-3">
        {steps.map((step, index) => {
          const isCompleted = index < activeStep;
          const isCurrent = index === activeStep;

          return (
            <li
              key={step.label}
              className={`flex items-start gap-3.5 rounded-xl border px-4 py-3 transition-all duration-300 ${
                isCurrent
                  ? "border-indigo-500/35 bg-indigo-500/[0.07]"
                  : isCompleted
                    ? "border-emerald-500/20 bg-emerald-500/[0.04]"
                    : "border-zinc-800/70 bg-zinc-950/30 opacity-55"
              }`}
            >
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                {isCompleted ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                ) : isCurrent ? (
                  <Loader2 className="h-4.5 w-4.5 animate-spin text-indigo-400" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-medium ${
                    isCompleted
                      ? "text-emerald-300"
                      : isCurrent
                        ? "text-zinc-100"
                        : "text-zinc-400"
                  }`}
                >
                  {step.label}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5 text-emerald-400/90">
          <ShieldCheck className="h-3.5 w-3.5" />
          Zero-retention in-memory processing
        </span>
        <span className="font-mono text-[11px]">Usually takes 5–12s</span>
      </div>
    </div>
  );
}
