/**
 * Résumé content — single source of truth shared by the styled /resume page
 * and the print-optimized /resume/print route (used to generate resume.pdf).
 * Keeping both in sync means the downloadable PDF never drifts from the site.
 */

export interface Job {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  tech?: string[];
}

export const JOBS: Job[] = [
  {
    title: "Full-Stack Developer",
    company: "myFirst Tech Sdn Bhd",
    period: "Mar 2025 – Present",
    bullets: [
      "Maintain and support the company's internal web portal, keeping production systems reliable.",
      "Designed and built the base architecture for Portal 3.0, the next-generation portal rebuild.",
      "Designed the customer journey for the company's subscription platform \u2014 mapping the end-to-end flow, not just implementing it.",
      "Designed and delivered the integration workflows for third-party systems \u2014 Singpass for national digital identity, and Airwallex and Stripe for payments, over webhook-driven event flows.",
      "Built a real-time, AI-integrated customer-support chat.",
      "Work AI-assisted day to day \u2014 Cursor and Anthropic's Claude in the editor, plus CLI-driven agents to automate routine tasks where the task suits it.",
    ],
    tech: ["Next.js", "TypeScript", "Go", "Singpass", "Stripe", "Airwallex", "Webhooks", "Firestore", "RTDB", "PostgreSQL"],
  },
  {
    title: "Junior Software Developer & Operations (FE)",
    company: "Guard Genius Sdn Bhd",
    period: "Aug 2024 – Mar 2025",
    bullets: [
      "Built and optimised responsive web applications, verified across devices.",
      "Integrated REST APIs with cross-functional teams to improve data flow and performance.",
      "Kept code quality with a staging/development Git branching strategy.",
      "Redesigned the company website in Figma, improving UX against business goals.",
      "Ran bug tracking and resolution in Sentry; automated email through a mail-server API.",
    ],
    tech: ["Vue.js", "Tailwind CSS", "Flask", "MySQL", "Git", "Figma", "Sentry"],
  },
  {
    title: "Software Developer Intern",
    company: "AQ Wise Sdn Bhd",
    period: "Mar 2024 – Jun 2024",
    bullets: [
      "Built an e-commerce platform with product management and shopping-cart features.",
      "Designed and managed the MySQL schema for catalogs, user profiles and order history.",
      "Shipped a responsive sidebar into a Flutter project; built dynamic interfaces in Blade.",
    ],
    tech: ["Flutter", "Laravel", "PHP", "MySQL", "Tailwind CSS"],
  },
];

export interface ResumeProject {
  name: string;
  desc: string;
  tags: string[];
  url?: string;
  note?: string;
}

export const PROJECT_GROUPS: { label: string; items: ResumeProject[] }[] = [
  {
    label: "Personal / Self-Hosted",
    items: [
      { name: "Atur", desc: "AI-connected personal life assistant — finance, scheduling, meetings, career, tasks.", tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"] },
      { name: "acadeon-nas", desc: "Self-hosted object storage with an owner console, built as Atur's file vault. Nightly integrity checks, an encrypted off-site copy, and expiring share links.", tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"] },
      { name: "acadeon-cli", desc: "Browser-based terminal behind layered sign-in (access gate, one-time codes, automatic blocking), with context rooms that let AI tools share one working context.", tags: ["Next.js", "TypeScript", "node-pty"] },
      { name: "brain", desc: "My assistant's memory drawn as a live 3D map of projects, decisions and notes, rebuilt every night.", tags: ["Next.js", "TypeScript", "3D graph"] },
      { name: "CPU–Motherboard Compatibility Checker", desc: "Final Year Project (UiTM Melaka) — browser extension that reads a live Lazada cart page and verifies CPU/motherboard compatibility before purchase. FastAPI rules service in Docker on Render.com; compatibility data scraped and normalised from manufacturer specs. Published to the Microsoft Edge add-ons store.", tags: ["JavaScript", "Python", "FastAPI", "Docker", "Data scraping", "Regex"], note: "Awarded Best Industrial Panel Final Year Project (2024)" },
    ],
  },
  {
    label: "Client / Freelance",
    items: [
      { name: "MNS Tech Store", desc: "E-commerce platform for PC parts and accessories.", tags: ["Laravel", "Blade", "MySQL", "Tailwind CSS"] },
      { name: "Bakers Heist", desc: "E-commerce storefront for a cake shop and bakery.", tags: ["HTML5", "CSS3", "JavaScript"], url: "https://bakers-heist.vercel.app" },
      { name: "Astral Apparel", desc: "Online store for Muslimah fashion — abaya, baju kurung, modest wear.", tags: ["HTML5", "CSS3", "JavaScript"], url: "https://astral-apparel.vercel.app" },
      { name: "PetCare Clinic System", desc: "Grooming and vet booking — appointments, pet profiles, service management.", tags: ["Laravel", "Blade", "MySQL", "JavaScript"] },
    ],
  },
];

export type SkillLevel = "expert" | "intermediate";
export interface SkillItem {
  name: string;
  /** Only stated where it means something — unmarked skills carry no claim. */
  level?: SkillLevel;
}

export const SKILL_GROUPS: { label: string; items: SkillItem[] }[] = [
  {
    label: "Languages",
    items: [
      { name: "TypeScript", level: "expert" },
      { name: "JavaScript", level: "expert" },
      { name: "Go" },
      { name: "Python" },
      { name: "PHP" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "Next.js", level: "expert" },
      { name: "React", level: "expert" },
      { name: "Vue.js", level: "expert" },
      { name: "Tailwind CSS" },
      { name: "SCSS/SASS" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", level: "expert" },
      { name: "Go" },
      { name: "FastAPI", level: "expert" },
      { name: "Flask" },
      { name: "Laravel" },
      { name: "REST API design" },
    ],
  },
  {
    label: "Database & ORM",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Prisma" },
    ],
  },
  {
    label: "Infra & DevOps",
    items: [
      { name: "Docker" },
      { name: "Git" },
      { name: "Linux server admin" },
      { name: "Cloudflare (Tunnels, Zero Trust)" },
      { name: "Supabase" },
      { name: "tmux" },
    ],
  },
  {
    // Flat scope, no level chips — matches how AI Tools is presented.
    label: "3rd-Party Integrations",
    items: [
      { name: "Stripe" },
      { name: "Airwallex" },
      { name: "Singpass" },
      { name: "Firestore / RTDB" },
    ],
  },
  {
    label: "AI Tools",
    items: [{ name: "Claude Code" }, { name: "Cursor" }, { name: "Antigravity" }],
  },
  {
    label: "Tools",
    items: [{ name: "Figma" }, { name: "Sentry" }, { name: "Android Studio" }, { name: "Flutter" }],
  },
];

export const EDUCATION = [
  { title: "Bachelor of Computer Science (Hons.)", school: "Universiti Teknologi MARA, Melaka (Kampus Jasin)", meta: "Jun 2023 · CGPA 3.18" },
  { title: "Diploma in Applied Science", school: "Universiti Teknologi MARA, Perlis (Kampus Arau)", meta: "Feb 2021 · CGPA 3.21" },
];

/**
 * Professional Summary sentences. Both surfaces (/resume and /resume/print,
 * the PDF source) render these joined with a single space into ONE flowing
 * paragraph — the array is just an editing convenience, not a line break.
 */
export const SUMMARY = [
  "Full-Stack Developer with 2+ years of experience building scalable web applications, specializing in TypeScript, Next.js, and Node.js across the full stack.",
  "Experienced in integrating third-party platforms end-to-end from vendor documentation, including Stripe, Airwallex, and Singpass.",
  "Led a development team of three to deliver production-ready products in agile environments, with a strong focus on clean architecture, maintainable code, and practical problem-solving.",
];
