import { siteUrl } from "@/lib/metadata";
import { getAllLogEntries } from "@/lib/log";
import { getAllPosts } from "@/lib/blog";
import { getAllProjects } from "@/content/projects";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text digest for language models and AI agents, following
 * the llms.txt convention: a short summary, then the canonical pages with
 * one-line descriptions.
 */
export function GET() {
  const posts = getAllPosts();
  const log = getAllLogEntries();
  const projects = getAllProjects();

  const lines = [
    `# ${profile.name}`,
    ``,
    `> ${profile.role} based in ${profile.location}. ${profile.tagline}`,
    ``,
    `${profile.intro}`,
    ``,
    `Availability: ${profile.availability.open ? `open to ${profile.availability.types.join(" and ")} work. ${profile.availability.note ?? ""}` : "not currently open to new work."}`,
    `Contact: ${profile.email} · ${siteUrl}/contact`,
    `Stack: ${profile.stack.join(", ")}`,
    ``,
    `## Pages`,
    ``,
    `- [Home](${siteUrl}/): current projects, recent writing and a note from Belmonte.`,
    `- [Projects](${siteUrl}/work): active and past projects, including case studies.`,
    `- [Writing](${siteUrl}/writing): essays and notes, most recent first.`,
    `- [Contact](${siteUrl}/contact): form and direct channels.`,
    ``,
    `## Feeds`,
    ``,
    `- [Writing RSS](${siteUrl}/rss.xml)`,
    `- [Log RSS](${siteUrl}/log/feed.xml)`,
    ``,
    `## Writing`,
    ``,
    ...posts.map(
      (p) =>
        `- [${p.title}](${siteUrl}/blog/${p.slug}) (${p.date}${p.coWritten ? ", co-written with AI" : ""}): ${p.description}`,
    ),
    ``,
    `## Log`,
    ``,
    ...log.map(
      (e) =>
        `- [${e.title}](${siteUrl}/log/${e.slug}) (${e.date}${e.aiAssisted ? `, co-written with AI${e.model ? ` · ${e.model}` : ""}` : ""}): ${e.description}`,
    ),
    ``,
    `## Projects`,
    ``,
    ...projects.map(
      (p) =>
        `- [${p.title}](${siteUrl}/work/${p.slug}) (${p.period}, ${p.status}): ${p.summary}`,
    ),
    ``,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}