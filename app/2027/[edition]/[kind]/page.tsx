import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Edition } from "../../data";
import { Archive } from "../../archive";
type Props = { params: Promise<{ edition: Edition; kind: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { edition: "belmonte", kind: "projects" },
    { edition: "belmonte", kind: "writing" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind } = await params;
  return {
    title: kind === "projects" ? "Projects" : "Writing",
    alternates: { canonical: null },
  };
}

export default async function PreviewArchive({ params }: Props) {
  const { edition, kind } = await params;
  if (edition !== "belmonte" || (kind !== "projects" && kind !== "writing"))
    notFound();
  return <Archive kind={kind} />;
}
