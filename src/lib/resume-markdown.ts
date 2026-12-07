/**
 * Plain-text résumé for AI readers, served at /resume.md and indexed by
 * /llms.txt. Built from the same data as /resume (resume-data.ts + content.ts),
 * so it cannot drift from the page. Content = exactly what /resume shows,
 * reordered for a reviewer.
 */
import { PROFILE, SOCIALS, ACHIEVEMENTS } from "@/lib/content";
import { JOBS, PROJECT_GROUPS, SKILL_GROUPS, EDUCATION, SUMMARY } from "@/lib/resume-data";

export const RESUME_PAGE_URL = `${PROFILE.siteUrl}/resume`;
export const RESUME_MD_URL = `${PROFILE.siteUrl}/resume.md`;
export const RESUME_PDF_URL = `${PROFILE.siteUrl}${PROFILE.resumePdf}`;

const GITHUB = SOCIALS.find((s) => s.icon === "github")!;

export function buildResumeMarkdown(): string {
  const out: string[] = [];
  const push = (...lines: string[]) => out.push(...lines);

  push(
    `# ${PROFILE.fullName}`,
    "",
    `**${PROFILE.role}**`,
    "",
    `- Location: ${PROFILE.location}`,
    `- Phone: ${PROFILE.phone}`,
    `- Email: ${PROFILE.email}`,
    "",
    `Canonical page: ${RESUME_PAGE_URL}`,
    "",
    "## Summary",
    "",
    SUMMARY.join(" "),
    "",
    "## Work experience",
    "",
  );

  for (const job of JOBS) {
    push(`### ${job.title} — ${job.company}`, "", `${job.period}`, "");
    for (const b of job.bullets) push(`- ${b}`);
    if (job.tech?.length) push("", `Tech: ${job.tech.join(", ")}`);
    push("");
  }

  push("## Projects", "");
  for (const group of PROJECT_GROUPS) {
    push(`### ${group.label}`, "");
    for (const p of group.items) {
      push(`- **${p.name}**: ${p.desc} (${p.tags.join(", ")})`);
      if (p.note) push(`  - ${p.note}`);
    }
    push("");
  }

  push("## Skills", "");
  for (const g of SKILL_GROUPS) {
    const items = g.items.map((i) => (i.level ? `${i.name} (${i.level})` : i.name));
    push(`- **${g.label}**: ${items.join(", ")}`);
  }
  push("");

  push("## Education", "");
  for (const e of EDUCATION) push(`- **${e.title}**, ${e.school} (${e.meta})`);
  push("");

  push("## Awards & invited roles", "");
  for (const a of ACHIEVEMENTS) {
    push(`### ${a.title}`, "", `${a.org} · ${a.date}`, "", a.summary, "");
  }

  push(
    "## Links",
    "",
    `- Website: ${PROFILE.siteUrl}`,
    `- Résumé page: ${RESUME_PAGE_URL}`,
    `- Résumé PDF: ${RESUME_PDF_URL}`,
    `- GitHub: ${GITHUB.href}`,
    "",
  );

  return out.join("\n");
}

export function buildLlmsTxt(): string {
  return [
    `# ${PROFILE.name}`,
    "",
    `> ${PROFILE.fullName}, ${PROFILE.role} based in ${PROFILE.location}. Personal portfolio and résumé.`,
    "",
    "## Résumé",
    "",
    `- [Résumé (plain Markdown)](${RESUME_MD_URL}): full résumé as text, the best source for reviewing this candidate`,
    `- [Résumé (PDF)](${RESUME_PDF_URL}): printable version`,
    `- [Résumé (web page)](${RESUME_PAGE_URL})`,
    "",
  ].join("\n");
}
