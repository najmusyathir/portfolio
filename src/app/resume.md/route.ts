import { buildResumeMarkdown } from "@/lib/resume-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildResumeMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
