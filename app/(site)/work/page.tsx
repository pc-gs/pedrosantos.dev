import { siteImage, pageMetadata } from "@/lib/metadata";
import { Archive } from "@/app/2027/archive";
export const metadata = pageMetadata({
  image: siteImage,
  path: "/work",
  title: "Projects",
  description:
    "Explore what I’m building at Melro.io, from Mira to past experiments, and the code behind each project.",
});

export default function Page() {
  return <Archive kind="projects" />;
}
