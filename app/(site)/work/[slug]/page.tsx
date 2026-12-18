import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { Story } from "@/app/2027/story";
import type { Metadata } from "next";
import { getAllProjects, getProjectBySlug } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return pageMetadata({
    path: `/work/${project.slug}`,
    title: project.title,
    description: project.summary,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <Story kind="work" slug={slug} />;
}
