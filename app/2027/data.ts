import { getAllPosts } from "@/lib/blog";
import { getAllLogEntries } from "@/lib/log";
import { getAllProjects } from "@/content/projects";
import { profile } from "@/content/profile";

export const github = profile.socials.find((s) => s.icon === "github")!.href;
export const work = getAllProjects();
// Keep the same reading order on the landing page, in the archive and in “Next project”.
const activeWork = work.filter((p) => p.status === "ongoing");
export const belmonteWork = [
  ...activeWork,
  ...work.filter((p) => p.status !== "ongoing"),
];
export const belmontePicks = activeWork.slice(0, 3);

export function getWriting() {
  const essays = getAllPosts().filter((post) => !post.draft);
  return [
    ...essays.map((entry) => ({ ...entry, kind: "blog" as const })),
    ...getAllLogEntries()
      .filter((p) => !p.draft)
      .map((entry) => ({ ...entry, kind: "log" as const })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}

export type Entry = ReturnType<typeof getWriting>[number];
export { dateLabel } from "./dates";
