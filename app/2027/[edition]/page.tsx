import type { Metadata } from "next";
import { Belmonte } from "../belmonte";
import { Studio } from "../studio";
import { Journal } from "../journal";
import type { Edition } from "../data";

type Props = { params: Promise<{ edition: Edition }> };
const covers = { belmonte: Belmonte, studio: Studio, journal: Journal };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition } = await params;
  return {
    title: "Software engineer in Belmonte, Portugal",
    alternates: { canonical: "/" },
    description:
      "Pedro Santos builds cross-platform apps and developer tools, and writes about the code behind them.",
    openGraph: {
      title: "Pedro Santos — Software Engineer",
      images: [
        "/2027/" +
          { belmonte: "belmonte-serra", studio: "key", journal: "etch" }[
            edition
          ] +
          ".webp",
      ],
    },
  };
}

export default async function Preview({ params }: Props) {
  const Cover = covers[(await params).edition];
  return <Cover />;
}
