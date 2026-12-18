import { pageMetadata, siteUrl } from "@/lib/metadata";
import { Story } from "@/app/2027/story";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllLogSlugs, getLogEntryBySlug } from "@/lib/log";
import { JsonLd } from "@/components/layout/json-ld";
import {
  generateArticleStructuredData,
  generateBreadcrumbStructuredData,
} from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLogEntryBySlug(slug);
  if (!entry) notFound();
  return pageMetadata({
    path: `/log/${entry.slug}`,
    title: entry.title,
    description: entry.description || entry.title,
    article: entry,
  });
}

export default async function LogEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getLogEntryBySlug(slug);
  if (!entry) notFound();

  return (
    <>
      <JsonLd
        data={generateArticleStructuredData({
          type: "TechArticle",
          title: entry.title,
          description: entry.description,
          url: `${siteUrl}/log/${entry.slug}`,
          datePublished: entry.date,
          tags: entry.tags,
          section: "The log",
        })}
      />
      <JsonLd
        data={generateBreadcrumbStructuredData([
          { name: "Home", url: siteUrl },
          { name: "The log", url: `${siteUrl}/writing` },
          { name: entry.title, url: `${siteUrl}/log/${entry.slug}` },
        ])}
      />
      <Story kind="log" slug={slug} />
    </>
  );
}
