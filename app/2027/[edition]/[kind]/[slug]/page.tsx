import type { Metadata } from "next";
import { getWriting, work, type Edition } from "../../../data";
import { Story, findItem } from "../../../story";
type Path = { edition: Edition; kind: string; slug: string };
type Props = { params: Promise<Path> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...work.map(({ slug }) => ({ kind: "work", slug })),
    ...getWriting().map(({ kind, slug }) => ({ kind, slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = await params;
  const item = findItem(path);
  const description = "summary" in item ? item.summary : item.description;
  const canonical =
    "draft" in item && item.draft ? null : `/${path.kind}/${path.slug}`;
  return {
    title: item.title,
    description,
    alternates: { canonical },
    openGraph: { title: item.title, description, type: "article" },
  };
}

export default async function PreviewStory({ params }: Props) {
  return <Story {...await params} />;
}
