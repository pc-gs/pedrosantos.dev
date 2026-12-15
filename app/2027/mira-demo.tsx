"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Pencil,
  RotateCcw,
  Trash2,
  Undo2,
  MousePointer2,
} from "lucide-react";

const inks = [
  { name: "Chalk", color: "#fffbea" },
  { name: "Coral", color: "#ff563b" },
  { name: "Sky", color: "#62e6ff" },
];
const example = [
  "M788 36 C662 13 500 84 515 183 S889 270 913 153 Q941 24 750 40",
  "M345 71 Q429 42 503 104 L483 62 M503 104 L457 105",
].map((d) => ({ d, color: inks[0].color }));

function point(event: PointerEvent<SVGSVGElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  return (
    Math.round(((event.clientX - box.left) * 1000) / box.width) +
    " " +
    Math.round(((event.clientY - box.top) * 563) / box.height)
  );
}

export function MiraDemo({ source }: { source?: string }) {
  const [ink, setInk] = useState<string | null>(null);
  const [paths, setPaths] = useState(example);
  const pen = useRef<SVGPathElement>(null);
  const active = useRef<number | null>(null);

  // Drawing on the SVG takes focus away from the toolbar.
  useEffect(() => {
    if (!ink) return;
    function stop(event: KeyboardEvent) {
      if (event.key === "Escape") setInk(null);
    }
    window.addEventListener("keydown", stop);
    return () => window.removeEventListener("keydown", stop);
  }, [ink]);

  function start(e: PointerEvent<SVGSVGElement>) {
    if (!ink || e.button !== 0 || !e.isPrimary || active.current !== null)
      return;
    active.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    pen.current?.setAttribute("d", "M" + point(e) + "l.01 0");
  }
  function draw(e: PointerEvent<SVGSVGElement>) {
    if (active.current !== e.pointerId || !pen.current) return;
    pen.current.setAttribute(
      "d",
      pen.current.getAttribute("d") + "L" + point(e),
    );
  }
  function end(e: PointerEvent<SVGSVGElement>) {
    if (active.current !== e.pointerId) return;
    const d = pen.current?.getAttribute("d");
    if (d && ink) setPaths((prev) => [...prev, { d, color: ink }]);
    pen.current?.removeAttribute("d");
    active.current = null;
  }

  return (
    <section
      className="mira-feature measure"
      id="demo"
      aria-labelledby="demo-title"
    >
      <div className="mira-caption">
        <h2 id="demo-title">
          <svg
            aria-hidden="true"
            width="27"
            height="27"
            viewBox="0 0 18 18"
            fill="currentColor"
            shapeRendering="crispEdges"
          >
            <path
              fillRule="evenodd"
              d="M12 0h2v1h2v2h2v3h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H4v1H0v-4h1v-3h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1V1h1zM9 5l4 4 1-1-4-4zM2 16l4-1-3-3z"
            />
          </svg>
          Try Mira
        </h2>
        <p>
          I built Mira with Tauri so I could circle a button on a shared screen,
          then click straight through the ink.
        </p>
        <p id="demo-help">
          Pick a pen and draw a route from the bridge to the castle.
        </p>
        <div className="mira-links">
          <Link href="/2027/belmonte/work/mira">
            How it works <ArrowRight size={16} />
          </Link>
          {source && (
            <a href={source}>
              GitHub <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
      <div className="map-demo">
        <div className="map-surface">
          <Image
            unoptimized
            draggable={false}
            src="/2027/valley-map.webp"
            width={1360}
            height={766}
            alt="A pixel map inspired by Belmonte, with a bridge on the lower left and the castle on the upper right."
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 563"
            preserveAspectRatio="none"
            className={ink ? "inking" : ""}
            onPointerDown={start}
            onPointerMove={draw}
            onLostPointerCapture={end}
          >
            <g
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {paths.map(({ color, d }, i) => (
                <path key={i} d={d} stroke={color} />
              ))}
              <path ref={pen} stroke={ink ?? "none"} />
            </g>
          </svg>
        </div>
        <div
          className="ink-tray"
          role="group"
          aria-label="Mira demo tools"
          aria-describedby="demo-help"
        >
          <button
            type="button"
            aria-label="Stop drawing"
            title="Stop drawing (Esc)"
            aria-pressed={!ink}
            onClick={() => setInk(null)}
          >
            <MousePointer2 />
          </button>
          {inks.map(({ name, color }) => (
            <button
              type="button"
              key={color}
              title={name + " pen"}
              aria-label={name + " pen"}
              aria-pressed={ink === color}
              onClick={() => setInk(ink === color ? null : color)}
            >
              <span style={{ color }} />
            </button>
          ))}
          <button
            type="button"
            disabled={!paths.length}
            aria-label="Undo stroke"
            title="Undo stroke"
            onClick={() => setPaths((prev) => prev.slice(0, -1))}
          >
            <Undo2 />
          </button>
          <button
            type="button"
            disabled={!paths.length}
            aria-label="Clear drawing"
            title="Clear drawing"
            onClick={() => setPaths([])}
          >
            <Trash2 />
          </button>
          <button
            type="button"
            aria-label="Reset demo"
            title="Reset demo"
            onClick={() => {
              setPaths(example);
              setInk(null);
            }}
          >
            <RotateCcw />
          </button>
        </div>
        <span className="ink-instruction" aria-live="polite">
          {ink ? (
            <>
              <Pencil size={14} /> Draw on the map
            </>
          ) : (
            ""
          )}
        </span>
      </div>
    </section>
  );
}
