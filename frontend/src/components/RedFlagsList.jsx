import { AlertCircle, AlertTriangle, Flag, Sparkles } from "lucide-react";

const SEVERITY_ORDER = { High: 0, Medium: 1, Tip: 2 };

const SEVERITY_STYLES = {
  High: {
    icon: AlertTriangle,
    iconClass: "text-rose-400",
    badgeClass: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    cardBorder: "border-rose-500/20 hover:border-rose-500/35",
    iconWrap: "border-rose-500/25 bg-rose-500/10",
  },
  Medium: {
    icon: AlertCircle,
    iconClass: "text-amber-400",
    badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    cardBorder: "border-amber-500/20 hover:border-amber-500/35",
    iconWrap: "border-amber-500/25 bg-amber-500/10",
  },
  Tip: {
    icon: Sparkles,
    iconClass: "text-indigo-400",
    badgeClass: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
    cardBorder: "border-zinc-800/90 hover:border-indigo-500/30",
    iconWrap: "border-indigo-500/25 bg-indigo-500/10",
  },
};

export default function RedFlagsList({ redFlags = [] }) {
  const sortedFlags = [...redFlags].sort(
    (a, b) => (SEVERITY_ORDER[a.severity] ?? 3) - (SEVERITY_ORDER[b.severity] ?? 3)
  );

  return (
    <section className="animate-fade-in-up rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-6 shadow-xl shadow-black/25 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Flag className="h-4.5 w-4.5 text-indigo-400" />
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            Recruiter Red Flags &amp; Quick Wins
          </h2>
        </div>

        <span className="font-mono text-xs text-zinc-500">
          {sortedFlags.length} {sortedFlags.length === 1 ? "check" : "checks"}
        </span>
      </div>

      {sortedFlags.length === 0 ? (
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          No recruiter red flags detected—your resume looks clean and well-structured.
        </div>
      ) : (
        <ul className="space-y-3">
          {sortedFlags.map((flag, index) => {
            const style = SEVERITY_STYLES[flag.severity] || SEVERITY_STYLES.Tip;
            const Icon = style.icon;

            return (
              <li
                key={`${flag.severity}-${flag.title}-${index}`}
                className={`flex items-start gap-3.5 rounded-xl border bg-zinc-950/50 p-4 transition-colors ${style.cardBorder}`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${style.iconWrap}`}
                >
                  <Icon className={`h-4.5 w-4.5 ${style.iconClass}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {flag.title}
                    </h3>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${style.badgeClass}`}
                    >
                      {flag.severity}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {flag.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
