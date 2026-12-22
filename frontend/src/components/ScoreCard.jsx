import { useEffect, useState } from "react";
import { Award, FileCheck2, Gauge, Layers } from "lucide-react";

function getScoreTheme(score) {
  if (score >= 75) {
    return {
      label: "Strong ATS Match",
      stroke: "#10B981",
      textClass: "text-emerald-400",
      badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      barClass: "bg-gradient-to-r from-emerald-500 to-teal-400",
      glowStyle: "drop-shadow(0 0 12px rgba(16, 185, 129, 0.35))",
    };
  }
  if (score >= 50) {
    return {
      label: "Moderate Match",
      stroke: "#F59E0B",
      textClass: "text-amber-400",
      badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
      barClass: "bg-gradient-to-r from-amber-500 to-yellow-400",
      glowStyle: "drop-shadow(0 0 12px rgba(245, 158, 11, 0.35))",
    };
  }
  return {
    label: "Needs Tailoring",
    stroke: "#F43F5E",
    textClass: "text-rose-400",
    badgeClass: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    barClass: "bg-gradient-to-r from-rose-500 to-pink-500",
    glowStyle: "drop-shadow(0 0 12px rgba(244, 63, 94, 0.35))",
  };
}

export default function ScoreCard({ overallScore = 0, verdict = "", subScores = {} }) {
  const clampedOverall = Math.max(0, Math.min(100, Math.round(overallScore)));
  const [animatedScore, setAnimatedScore] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));

    let frameId;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * clampedOverall));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frameId);
    };
  }, [clampedOverall]);

  const theme = getScoreTheme(clampedOverall);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = mounted
    ? circumference - (clampedOverall / 100) * circumference
    : circumference;

  const breakdownItems = [
    {
      key: "skills_match",
      label: "Keyword & Skills Alignment",
      value: Math.max(0, Math.min(100, Math.round(subScores.skills_match ?? 0))),
      icon: Layers,
    },
    {
      key: "experience_impact",
      label: "Experience & Impact",
      value: Math.max(0, Math.min(100, Math.round(subScores.experience_impact ?? 0))),
      icon: Award,
    },
    {
      key: "ats_formatting",
      label: "ATS Formatting & Readability",
      value: Math.max(0, Math.min(100, Math.round(subScores.ats_formatting ?? 0))),
      icon: FileCheck2,
    },
  ];

  return (
    <section className="animate-fade-in-up rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-6 shadow-xl shadow-black/25 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge className="h-4.5 w-4.5 text-indigo-400" />
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            ATS Match Overview
          </h2>
        </div>
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${theme.badgeClass}`}
        >
          {theme.label}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Circular Progress Ring */}
        <div className="flex flex-col items-center justify-center md:col-span-4">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg
              className="h-full w-full -rotate-90"
              viewBox="0 0 160 160"
              aria-label={`Overall ATS Match Score ${clampedOverall}%`}
            >
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="#27272A"
                strokeWidth="12"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={theme.stroke}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{
                  filter: theme.glowStyle,
                  transition: "stroke-dashoffset 950ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span
                className={`font-mono text-4xl font-bold tracking-tight ${theme.textClass}`}
              >
                {animatedScore}%
              </span>
              <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                ATS Score
              </span>
            </div>
          </div>
        </div>

        {/* Verdict & 3 Sub-Scores */}
        <div className="space-y-5 md:col-span-8">
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
              Executive Verdict
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
              {verdict}
            </p>
          </div>

          <div className="space-y-3.5">
            {breakdownItems.map(({ key, label, value, icon: Icon }) => {
              const barTheme = getScoreTheme(value);
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-zinc-300">
                      <Icon className="h-3.5 w-3.5 text-zinc-500" />
                      {label}
                    </span>
                    <span className={`font-mono font-semibold ${barTheme.textClass}`}>
                      {value}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/90">
                    <div
                      className={`h-full rounded-full ${barTheme.barClass}`}
                      style={{
                        width: mounted ? `${value}%` : "0%",
                        transition: "width 850ms cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
