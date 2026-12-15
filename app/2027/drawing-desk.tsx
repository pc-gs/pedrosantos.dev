"use client";
import Link from "next/link";
import { useState, useRef, type PointerEvent, type ReactNode } from "react";
import {
  Pencil,
  Highlighter,
  Undo2,
  Trash2,
  MousePointer2,
} from "lucide-react";

type Tool = "pen" | "highlight";
type Stroke = { tool: Tool; points: string };

export function DrawingDesk({ children }: { children: ReactNode }) {
  const [tool, setTool] = useState<Tool | null>(null);
  const [lines, setLines] = useState<Stroke[]>([]);
  const active = useRef<number | null>(null);

  function point(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.round(((event.clientX - box.left) * 1000) / box.width);
    const y = Math.round(((event.clientY - box.top) * 400) / box.height);
    return x + "," + y;
  }
  function start(event: PointerEvent<SVGSVGElement>) {
    if (!tool || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    active.current = event.pointerId;
    const pos = point(event);
    setLines((prev) => [...prev, { tool, points: pos + " " + pos }]);
  }
  function move(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerId !== active.current) return;
    const next = point(event);
    setLines((prev) => {
      const last = prev.at(-1);
      if (!last) return prev;
      return [
        ...prev.slice(0, -1),
        { ...last, points: last.points + " " + next },
      ];
    });
  }
  return (
    <div
      className="desk measure"
      onKeyDown={(event) => {
        if (event.key === "Escape") setTool(null);
      }}
    >
      {children}
      <svg
        aria-hidden="true"
        className={tool ? "drawing active" : "drawing"}
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={() => {
          active.current = null;
        }}
      >
        {lines.map(({ tool, points }, index) => (
          <polyline
            key={index}
            points={points}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            stroke={tool === "pen" ? "#1847f8" : "#ffe500"}
            opacity={tool === "pen" ? 1 : 0.62}
            strokeWidth={tool === "pen" ? 5 : 23}
          />
        ))}
      </svg>
      <div className="demo">
        <span className="scribble" aria-live="polite">
          {tool ? "Draw on the title" : "Try my pen"}
          <svg
            viewBox="0 0 76 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M73 3C30 -4 5 21 9 54M1 43L9 55Q13 49 23 43" />
          </svg>
        </span>
        <div
          role="group"
          aria-label="Try Mira on the headline"
          className="tools"
        >
          <button
            aria-pressed={!tool}
            onClick={() => setTool(null)}
            title="Stop drawing"
            aria-label="Stop drawing"
          >
            <MousePointer2 />
          </button>
          <button
            aria-pressed={tool === "pen"}
            onClick={() => setTool(tool === "pen" ? null : "pen")}
            title="Draw on the title"
            aria-label="Pen"
          >
            <Pencil />
          </button>
          <button
            aria-pressed={tool === "highlight"}
            onClick={() => setTool(tool === "highlight" ? null : "highlight")}
            title="Highlight the title"
            aria-label="Highlighter"
          >
            <Highlighter />
          </button>
          <button
            disabled={!lines.length}
            onClick={() => setLines((prev) => prev.slice(0, -1))}
            aria-label="Undo stroke"
            title="Undo"
          >
            <Undo2 />
          </button>
          <button
            disabled={!lines.length}
            onClick={() => setLines([])}
            aria-label="Clear drawing"
            title="Clear"
          >
            <Trash2 />
          </button>
        </div>
        <Link href="/2027/studio/work/mira">About Mira</Link>
      </div>
    </div>
  );
}
