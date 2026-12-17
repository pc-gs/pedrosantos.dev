"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Melro } from "./melro";

export function Perch({
  place,
  children,
}: {
  place: "shoulder" | "workshop" | "writing";
  children?: ReactNode;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const [greeting, setGreeting] = useState(0);

  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setInteractive(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const perch = button.current;
    if (!perch || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return;
        setGreeting(1);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(perch);
    return () => observer.disconnect();
  }, []);

  const bird = <Melro key={greeting} speaking={greeting > 0} />;
  return (
    <button
      ref={button}
      disabled={!interactive}
      type="button"
      className={`perch perch-${place}`}
      aria-label={
        place === "shoulder"
          ? "Greet the melro on Pedro’s shoulder"
          : "Greet the melro"
      }
      onClick={() => setGreeting((n) => n + 1)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setGreeting((n) => n + 1);
      }}
    >
      {place === "shoulder" ? (
        <span className="messenger">
          {bird}
          {children}
        </span>
      ) : (
        bird
      )}
    </button>
  );
}
