"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";

const views = [
  {
    src: "/2027/belmonte.webp",
    title: "Original · em uso",
    description: "Rio no vale e bandeira na torre do castelo ao pôr do sol.",
  },
  {
    src: "/2027/belmonte-serra.webp",
    title: "Alternativa",
    description:
      "Campos no vale, casas de telha e torre de pedra sobre a encosta.",
  },
];

export function Comparison() {
  const [overlay, setOverlay] = useState(false);
  const [split, setSplit] = useState(50);

  return (
    <>
      <header>
        <h1>Belmonte</h1>
        <div role="group" aria-label="Modo de comparação">
          <button aria-pressed={!overlay} onClick={() => setOverlay(false)}>
            Lado a lado
          </button>
          <button aria-pressed={overlay} onClick={() => setOverlay(true)}>
            Sobrepor
          </button>
        </div>
      </header>
      <div className={overlay ? "panoramas overlaid" : "panoramas"}>
        {views.map((view, index) => (
          <figure key={view.src}>
            <figcaption>
              <a href={view.src} target="_blank" rel="noopener">
                {view.title} <ArrowUpRight size={16} />
              </a>
            </figcaption>
            <Image
              unoptimized
              src={view.src}
              alt={view.description}
              width={2172}
              height={724}
              priority
              style={
                overlay && index === 1
                  ? { clipPath: "inset(0 0 0 " + split + "%)" }
                  : undefined
              }
            />
          </figure>
        ))}
        {overlay && (
          <div className="split-control">
            <span style={{ left: split + "%" }}>
              <MoveHorizontal size={34} />
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={split}
              aria-label="Parte visível da paisagem original"
              aria-valuetext={
                split + "% da original, " + (100 - split) + "% da alternativa"
              }
              onChange={(event) => setSplit(event.target.valueAsNumber)}
            />
          </div>
        )}
      </div>
      {overlay && <p>Arrasta a divisória ou usa as setas do teclado.</p>}
    </>
  );
}
