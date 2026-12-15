import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Comparison } from "./comparison";
import "./paisagem.css";

export const metadata: Metadata = { title: "Belmonte · Comparar paisagens" };

export default function LandscapePage() {
  return (
    <main className="landscape-compare" lang="pt-PT">
      <div>
        <nav aria-label="Portfólio">
          <Link href="/2027">
            <ArrowLeft size={17} /> Versões
          </Link>
          <Link href="/2027/belmonte">
            Abrir portfólio <ArrowUpRight size={17} />
          </Link>
        </nav>
        <Comparison />
      </div>
    </main>
  );
}
