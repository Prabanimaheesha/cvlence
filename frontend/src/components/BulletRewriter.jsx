import { useState } from "react";
import { ArrowDown, Check, Copy, Lightbulb, Sparkles, Wand2 } from "lucide-react";

/**
 * Highlight bracketed metric placeholders like [X%] or [N] in improved bullets
 * so candidates immediately see where to plug in their real metrics.
 */
function renderHighlightedBullet(text) {
  const parts = String(text || "").split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith("[") && part.endsWith("]")) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded border border-indigo-400/35 bg-indigo-500/20 px-1.5 py-0.2 font-mono text-xs font-medium text-indigo-200"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function BulletRewriter({ rewrites = [] }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => {
        setCopiedIndex((prev) => (prev === index ? null : prev));
      }, 2000);
    } catch {
      // Fallback copy for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedIndex(index);
      setTimeout(() => {
        setCopiedIndex((prev) => (prev === index ? null : prev));
      }, 2000);
    }
  };

  return (
    <section className="animate-fade-in-up rounded-2xl border border-zinc-800/90 bg-[#18181B]/90 p-6 shadow-xl shadow-black/25 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Wand2 className="h-4.5 w-4.5 text-indigo-400" />
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            AI Bullet-Point Rewriter
          </h2>
          <span className="rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300">
            STAR Method
          </span>
        </div>

        <span className="font-mono text-xs text-zinc-500">
          {rewrites.length} high-impact {rewrites.length === 1 ? "upgrade" : "upgrades"}
        </span>
      </div>

      {rewrites.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-5 text-sm text-zinc-400">
          Your resume bullet points already read strongly for this role.
        </div>
      ) : (
        <div className="space-y-4">
          {rewrites.map((item, index) => {
            const isCopied = copiedIndex === index;

            return (
              <article
                key={`${index}-${item.original?.slice(0, 24)}`}
                className="rounded-xl border border-zinc-800/90 bg-zinc-950/55 p-4 transition-colors hover:border-zinc-700/90 sm:p-5"
              >
                {/* Original Bullet */}
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Original Bullet #{index + 1}
                  </span>
                  <p className="mt-1.5 rounded-lg border border-zinc-800/70 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-zinc-400 line-through decoration-zinc-600/70">
                    {item.original}
                  </p>
                </div>

                <div className="my-2.5 flex items-center gap-2 pl-2 text-zinc-600">
                  <ArrowDown className="h-3.5 w-3.5 text-indigo-400/80" />
                  <span className="text-[11px] font-medium text-indigo-400/90">
                    STAR Rewrite
                  </span>
                </div>

                {/* Improved Rewrite */}
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/[0.06] p-3.5 sm:p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <p className="text-sm leading-relaxed font-medium text-zinc-100">
                      {renderHighlightedBullet(item.improved)}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.improved, index)}
                      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                        isCopied
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : "border-zinc-700/80 bg-zinc-900/90 text-zinc-200 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-zinc-400" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Why it works */}
                  <div className="mt-3 flex items-start gap-2 border-t border-indigo-500/15 pt-2.5 text-xs text-zinc-400">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>
                      <strong className="font-medium text-zinc-300">Why it works:</strong>{" "}
                      {item.reason}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
        <span>
          Replace highlighted placeholders like{" "}
          <span className="font-mono text-indigo-300">[X%]</span> with your real metrics before sending.
        </span>
      </div>
    </section>
  );
}
