import { RotateCcw, ScanSearch, ShieldCheck } from "lucide-react";

export default function Navbar({ hasResult, onReset }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onReset}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="CVLens Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/20 via-indigo-500/10 to-emerald-500/10 text-indigo-400 shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)] transition-transform duration-200 group-hover:scale-105">
            <ScanSearch className="h-4.5 w-4.5" />
          </span>
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold tracking-tight text-zinc-100">
              CV<span className="text-indigo-400">Lens</span>
            </span>
            <span className="hidden rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:inline-block">
              ATS AI
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className="flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
            title="Resumes are extracted strictly in memory and never saved to disk or any database."
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span>Your CV is never stored</span>
          </div>

          {hasResult && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#18181B] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800/80"
            >
              <RotateCcw className="h-3.5 w-3.5 text-zinc-400" />
              <span className="hidden sm:inline">New Scan</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
