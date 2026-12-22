import { CheckCircle2, Cpu, MessageSquareDashed, Tags, XCircle } from "lucide-react";

function KeywordGroup({
  title,
  subtitle,
  items,
  icon: Icon,
  iconColor,
  badgeClass,
  emptyText,
}) {
  return (
    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/45 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className={`h-4 w-4 ${iconColor}`} />
          <h3 className="text-sm font-medium text-zinc-200">{title}</h3>
        </div>
        <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
          {items.length}
        </span>
      </div>
      <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>

      <div className="mt-3.5 flex flex-wrap gap-2">
        {items.length > 0 ? (
          items.map((keyword) => (
            <span
              key={keyword}
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors ${badgeClass}`}
            >
              {keyword}
            </span>
          ))
        ) : (
          <span className="text-xs italic text-zinc-500">{emptyText}</span>
        )}
      </div>
    </div>
  );
}

export default function KeywordGap({ keywords = {} }) {
  const matched = keywords.matched || [];
  const missingTechnical = keywords.missing_technical || [];
  const missingSoft = keywords.missing_soft || [];

  const totalJdKeywords =
    matched.length + missingTechnical.length + missingSoft.length;
  const coveragePct =
    totalJdKeywords > 0 ? Math.round((matched.length / totalJdKeywords) * 100) : 0;

  return (
    <section className="animate-fade-in-up rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-6 shadow-xl shadow-black/25 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Tags className="h-4.5 w-4.5 text-indigo-400" />
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            Keyword Gap Analysis
          </h2>
        </div>

        {totalJdKeywords > 0 && (
          <span className="font-mono text-xs text-zinc-400">
            <span className="text-emerald-400">{matched.length}</span> /{" "}
            {totalJdKeywords} JD keywords matched ({coveragePct}%)
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <KeywordGroup
          title="Matched Keywords"
          subtitle="Skills found in both your CV and the JD."
          items={matched}
          icon={CheckCircle2}
          iconColor="text-emerald-400"
          badgeClass="border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
          emptyText="No direct keyword matches detected."
        />

        <KeywordGroup
          title="Missing Technical Skills"
          subtitle="Hard skills from the JD to highlight if truthful."
          items={missingTechnical}
          icon={Cpu}
          iconColor="text-rose-400"
          badgeClass="border-rose-500/25 bg-rose-500/10 text-rose-300"
          emptyText="No critical technical gaps detected."
        />

        <KeywordGroup
          title="Missing Soft & Domain Skills"
          subtitle="Workflow, leadership, or domain signals to weave in."
          items={missingSoft}
          icon={MessageSquareDashed}
          iconColor="text-amber-400"
          badgeClass="border-amber-500/25 bg-amber-500/10 text-amber-300"
          emptyText="No missing soft or domain skills detected."
        />
      </div>

      {missingTechnical.length > 0 && (
        <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400/80" />
          <span>
            Only add missing keywords where you genuinely have hands-on or project experience.
          </span>
        </div>
      )}
    </section>
  );
}
