import { getAllPosts } from "@/lib/blog";
import { getAllLogEntries } from "@/lib/log";
import { getAllProjects } from "@/content/projects";
import { profile } from "@/content/profile";

export const editions = ["belmonte", "studio", "journal"] as const;
export type Edition = (typeof editions)[number];

export const github = profile.socials.find((s) => s.icon === "github")!.href;
export const mailto = "mailto:" + profile.email;
export const work = getAllProjects();
// Keep the same reading order on the landing page, in the archive and in “Next project”.
const activeWork = work.filter((p) => p.status === "ongoing");
export const belmonteWork = [
  ...activeWork,
  ...work.filter((p) => p.status !== "ongoing"),
];
export const belmontePicks = activeWork.slice(0, 2);
export const demoProject = belmontePicks.find((p) => p.slug === "mira");
export const draft = "inside-mira";

export function getWriting() {
  const essays = getAllPosts({ previewSlug: draft }).filter(
    (p) => !p.draft || p.slug === draft,
  );
  return [
    ...essays.map((entry) => ({ ...entry, kind: "blog" as const })),
    ...getAllLogEntries()
      .filter((p) => !p.draft)
      .map((entry) => ({ ...entry, kind: "log" as const })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}

export type Entry = ReturnType<typeof getWriting>[number];
export type Preview = Pick<
  Entry,
  "kind" | "slug" | "title" | "date" | "readingTime" | "description"
>;

export function getPreviews(): Preview[] {
  return getWriting().map(
    ({ kind, slug, title, date, readingTime, description }) => ({
      kind,
      slug,
      title,
      date,
      readingTime,
      description,
    }),
  );
}

export { dateLabel } from "./dates";
