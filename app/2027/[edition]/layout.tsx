import { Caveat, Jersey_10, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";
import { editions } from "../data";
import { Colophon } from "../shared";
import "../belmonte.css";
import "../studio.css";
import "../journal.css";

const pixel = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  variable: "--pixel",
  preload: false,
});
const pen = Caveat({ subsets: ["latin"], variable: "--pen", preload: false });
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
  preload: false,
});
const fonts = { belmonte: pixel, studio: pen, journal: serif };

export function generateStaticParams() {
  return editions.map((edition) => ({ edition }));
}
export const dynamicParams = false;

export default async function EditionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ edition: string }>;
}) {
  const { edition } = await params;
  const name = editions.find((item) => item === edition);
  if (!name) notFound();
  return (
    <div id="top" className={`folio ${name} ${fonts[name].variable}`}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      {children}
      <Colophon edition={name} />
    </div>
  );
}
