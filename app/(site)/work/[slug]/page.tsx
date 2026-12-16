import { Story } from "@/app/2027/story";
import type { Metadata } from "next";
import { getAllProjects, getProjectBySlug } from "@/content/projects";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pedrosantos.dev";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = getProjectBySlug(slug);
    if (!project) return { title: "Not found" };
    return {
      title: project.title,
      description: project.summary,
      alternates: { canonical: `/work/${project.slug}` },
      openGraph: {
        title: `${project.title} — Pedro Santos`,
        description: project.summary,
        url: `${SITE_URL}/work/${project.slug}`,
      },
    };
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <Story edition="belmonte" kind="work" slug={slug} />;
}
