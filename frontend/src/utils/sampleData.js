const SAMPLE_RESUME_LINES = [
  "ALEX RIVERA",
  "Full-Stack Software Engineer | San Francisco, CA | alex.rivera@example.com",
  "",
  "SUMMARY",
  "Software engineer with 3 years of experience building web applications with Python, FastAPI, React, and PostgreSQL.",
  "Passionate about clean code, user experience, and collaborative software development.",
  "",
  "TECHNICAL SKILLS",
  "Languages: Python, JavaScript, TypeScript, SQL, HTML, CSS",
  "Frameworks & Tools: FastAPI, React, Tailwind CSS, PostgreSQL, Git, REST APIs",
  "",
  "EXPERIENCE",
  "Software Engineer - CloudPulse Labs (2024 - Present)",
  "- Worked on backend APIs using Python and FastAPI for customer analytics dashboards.",
  "- Built frontend features in React and helped improve page design with Tailwind CSS.",
  "- Responsible for writing SQL queries and fixing database bugs reported by support.",
  "- Helped onboard junior developers and participated in team meetings.",
  "",
  "Junior Web Developer - BrightGrid Tech (2022 - 2024)",
  "- Maintained internal tools and updated existing JavaScript components.",
  "- Assisted senior engineers with API integrations and manual QA testing before releases.",
  "- Created documentation for onboarding and project setup.",
  "",
  "EDUCATION",
  "B.S. in Computer Science - State University (2018 - 2022)",
];

export const SAMPLE_JOB_DESCRIPTION = `Senior Full-Stack Software Engineer (Python / React)

About the Role:
We are looking for a product-minded Full-Stack Software Engineer to design, build, and scale customer-facing web applications and high-throughput APIs. You will collaborate closely with Product Managers, Designers, and DevOps engineers in an Agile environment.

Key Responsibilities:
- Architect and maintain scalable RESTful APIs using Python and FastAPI backed by PostgreSQL.
- Build responsive, accessible user interfaces using React, TypeScript, and Tailwind CSS.
- Containerize services with Docker and maintain automated CI/CD pipelines (GitHub Actions).
- Write comprehensive automated unit and integration tests (Pytest, Jest) to ensure high reliability.
- Monitor production performance, optimize slow SQL queries, and improve API latency.
- Partner across teams through code reviews, RFC design docs, and Agile sprint ceremonies.

Requirements:
- 3+ years of production experience with Python, React, TypeScript, and SQL.
- Hands-on experience with Docker, CI/CD automation, and cloud deployments (AWS or GCP).
- Strong understanding of automated testing, observability, and API security best practices.
- Proven track record of measurable impact and cross-functional collaboration.`;

function escapePdfText(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/**
 * Generate a valid, text-selectable PDF 1.4 File object strictly in memory
 * so visitors can test the full upload + PyMuPDF + Gemini pipeline in one click.
 */
export function createSamplePdfFile() {
  const streamLines = [
    "BT",
    "/F1 10.5 Tf",
    "48 760 Td",
    "15 TL",
  ];

  SAMPLE_RESUME_LINES.forEach((line, index) => {
    const escaped = escapePdfText(line);
    if (index === 0) {
      streamLines.push(`(${escaped}) Tj`);
    } else {
      streamLines.push(`T* (${escaped}) Tj`);
    }
  });
  streamLines.push("ET");

  const streamContent = streamLines.join("\n");
  const encoder = new TextEncoder();
  const streamByteLength = encoder.encode(streamContent).length;

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    `5 0 obj\n<< /Length ${streamByteLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  const header = "%PDF-1.4\n";
  const parts = [header];
  const offsets = [0];
  let byteOffset = encoder.encode(header).length;

  for (const obj of objects) {
    offsets.push(byteOffset);
    parts.push(obj);
    byteOffset += encoder.encode(obj).length;
  }

  const xrefOffset = byteOffset;
  const xrefLines = [
    "xref",
    `0 ${objects.length + 1}`,
    "0000000000 65535 f ",
  ];
  for (let i = 1; i < offsets.length; i += 1) {
    xrefLines.push(`${String(offsets[i]).padStart(10, "0")} 00000 n `);
  }

  const trailer = [
    xrefLines.join("\n"),
    "trailer",
    `<< /Size ${objects.length + 1} /Root 1 0 R >>`,
    "startxref",
    String(xrefOffset),
    "%%EOF\n",
  ].join("\n");

  parts.push(trailer);

  const blob = new Blob(parts, { type: "application/pdf" });
  return new File([blob], "Alex_Rivera_Sample_CV.pdf", {
    type: "application/pdf",
  });
}
