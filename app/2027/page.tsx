import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Columns2 } from "lucide-react";
import { Miniature } from "./miniature";
import "./chooser.css";

export const metadata: Metadata = { title: "Portfólio 2027" };
const designs = [
  {
    path: "belmonte",
    name: "Belmonte",
    summary:
      "A paisagem de Belmonte em pixel art. A história do Pedro, os projetos em curso e as notas do que vai aprendendo.",
  },
  {
    path: "journal",
    name: "Journal",
    summary:
      "Um caderno de engenharia. Filtra as notas e os artigos ou explora os projetos na coluna lateral.",
  },
  {
    path: "studio",
    name: "Studio",
    summary:
      "Os projetos em primeiro plano. Escolhe a caneta do Mira e experimenta desenhar sobre o título.",
  },
];

export default function Compare() {
  return (
    <main className="chooser" lang="pt-PT">
      <div>
        <header>
          <h1>
            Pedro Santos <span>/ Portfólio 2027</span>
          </h1>
          <Link href="/">
            Site atual <ArrowUpRight size={18} />
          </Link>
        </header>
        <ul>
          {designs.map((d) => (
            <li key={d.path}>
              <Link href={"/2027/" + d.path}>
                <Miniature path={d.path} />
                <h2>
                  {d.name} <ArrowUpRight />
                </h2>
                <p>{d.summary}</p>
              </Link>
              {d.path === "belmonte" && (
                <Link href="/2027/paisagem" className="compare-views">
                  <Columns2 size={16} /> Comparar as duas paisagens
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
