/**
 * Format a structured CVLens analysis payload into a clean Markdown report.
 */
export function buildMarkdownReport(
  analysis,
  filename = "Resume.pdf",
  benchmark = null
) {
  const {
    overall_score: overallScore = 0,
    verdict = "",
    sub_scores: subScores = {},
    keywords = {},
    bullet_rewrites: bulletRewrites = [],
    red_flags: redFlags = [],
  } = analysis || {};

  const formatList = (items) =>
    items && items.length > 0 ? items.map((item) => `\`${item}\``).join(", ") : "_None_";

  const lines = [
    "# CVLens ATS Analysis Report",
    "",
    `- **Resume:** ${filename}`,
    ...(benchmark?.company && benchmark?.role
      ? [`- **Benchmark:** ${benchmark.company} • ${benchmark.role}`]
      : []),
    `- **Overall ATS Match Score:** **${overallScore}%**`,
    "",
    "## Executive Verdict",
    verdict,
    "",
    "## Score Breakdown",
    "| Category | Score |",
    "| --- | ---: |",
    `| Keyword & Skills Alignment | ${subScores.skills_match ?? 0}% |`,
    `| Experience & Impact | ${subScores.experience_impact ?? 0}% |`,
    `| ATS Formatting & Readability | ${subScores.ats_formatting ?? 0}% |`,
    "",
    "## Keyword Gap Analysis",
    `- **Matched Keywords:** ${formatList(keywords.matched)}`,
    `- **Missing Technical / Hard Skills:** ${formatList(keywords.missing_technical)}`,
    `- **Missing Soft / Domain Skills:** ${formatList(keywords.missing_soft)}`,
    "",
    "## AI Bullet-Point Rewrites (STAR Method)",
  ];

  if (bulletRewrites.length === 0) {
    lines.push("_No bullet rewrites suggested._");
  } else {
    bulletRewrites.forEach((item, index) => {
      lines.push(
        `### Rewrite ${index + 1}`,
        `- **Original:** ${item.original}`,
        `- **Improved:** ${item.improved}`,
        `- **Why it works:** ${item.reason}`,
        ""
      );
    });
  }

  lines.push("## Recruiter Red Flags & Quick Wins");
  if (redFlags.length === 0) {
    lines.push("_No major red flags detected._");
  } else {
    redFlags.forEach((flag) => {
      lines.push(`- **[${flag.severity}] ${flag.title}:** ${flag.detail}`);
    });
  }

  lines.push("", "---", "_Generated with CVLens — Privacy-First AI ATS Analyzer_");

  return lines.join("\n");
}

export function downloadMarkdownReport(
  analysis,
  filename = "Resume.pdf",
  benchmark = null
) {
  const markdown = buildMarkdownReport(analysis, filename, benchmark);
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const safeStem = filename.replace(/\.pdf$/i, "").replace(/[^a-z0-9_-]+/gi, "_");
  const link = document.createElement("a");
  link.href = url;
  link.download = `${safeStem || "cvlens"}_ats_report.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
