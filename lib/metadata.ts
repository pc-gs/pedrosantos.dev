import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://pedrosantos.dev"
).replace(/\/$/, "");
export const siteTitle =
  "Pedro Santos — Software engineer in Belmonte, Portugal";
export const siteDescription =
  "I build apps from Belmonte, Portugal, and write about what I learn along the way.";

export const siteImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteTitle,
};

type Page = {
  path: string;
  title: string;
  description: string;
  image?: typeof siteImage;
  article?: { date: string; tags: string[] };
};

// Next replaces nested metadata when a page overrides it. Keep the canonical,
// feed links and both share cards together. Image routes supply the artwork.
export function pageMetadata({
  path,
  title,
  description,
  article,
  image,
}: Page): Metadata {
  const fullTitle = path === "/" ? title : `${title} — ${profile.name}`;
  const artwork = image ? { images: [image] } : {};
  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": [
          { url: "/rss.xml", title: "Pedro Santos — Essays" },
          { url: "/log/feed.xml", title: "Pedro Santos — Notes" },
        ],
      },
    },
    openGraph: {
      ...artwork,
      title: fullTitle,
      description,
      url: path,
      siteName: "pedrosantos.dev",
      locale: "en_US",
      ...(article
        ? {
            type: "article",
            authors: [profile.name],
            publishedTime: article.date,
            tags: article.tags,
          }
        : { type: "website" }),
    },
    twitter: {
      ...artwork,
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@pcgs_tsx",
    },
  };
}
