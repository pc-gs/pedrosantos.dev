"use client";

import { useEffect, useRef, useState } from "react";
import { Melro } from "./melro";

export function Perch({
  place,
}: {
  place: "shoulder" | "workshop" | "writing";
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
      <Melro key={greeting} speaking={greeting > 0} />
    </button>
  );
}
