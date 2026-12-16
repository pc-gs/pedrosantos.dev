import { Story } from "@/app/2027/story";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllLogSlugs, getLogEntryBySlug } from "@/lib/log";
import { JsonLd } from "@/components/layout/json-ld";
import {
  generateArticleStructuredData,
  generateBreadcrumbStructuredData,
} from "@/lib/structured-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pedrosantos.dev";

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
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description || undefined,
    alternates: { canonical: `/log/${entry.slug}` },
    openGraph: {
      title: entry.title,
      description: entry.description || undefined,
      type: "article",
      publishedTime: entry.date,
      tags: entry.tags,
    },
  };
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
      {" "}
      <JsonLd
        data={generateArticleStructuredData({
          type: "TechArticle",
          title: entry.title,
          description: entry.description,
          url: `${SITE_URL}/log/${entry.slug}`,
          datePublished: entry.date,
          tags: entry.tags,
          section: "The log",
        })}
      />
      <JsonLd
        data={generateBreadcrumbStructuredData([
          { name: "Home", url: SITE_URL },
          { name: "The log", url: `${SITE_URL}/writing` },
          { name: entry.title, url: `${SITE_URL}/log/${entry.slug}` },
        ])}
      />
      <Story edition="belmonte" kind="log" slug={slug} />
    </>
  );
}
