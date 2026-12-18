import { pageMetadata, siteUrl } from "@/lib/metadata";
import { Story } from "@/app/2027/story";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs } from "@/lib/blog";
import { JsonLd } from "@/components/layout/json-ld";
import {
  generateArticleStructuredData,
  generateBreadcrumbStructuredData,
} from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description || post.title,
    article: post,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={generateArticleStructuredData({
          title: post.title,
          description: post.description,
          url: `${siteUrl}/blog/${post.slug}`,
          datePublished: post.date,
          tags: post.tags,
          section: "Essays",
        })}
      />
      <JsonLd
        data={generateBreadcrumbStructuredData([
          { name: "Home", url: siteUrl },
          { name: "Essays", url: `${siteUrl}/writing` },
          { name: post.title, url: `${siteUrl}/blog/${post.slug}` },
        ])}
      />
      <Story kind="blog" slug={slug} />
    </>
  );
}
