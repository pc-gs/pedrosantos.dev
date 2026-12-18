"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Flock } from "./blackbird";
import { Perch } from "./perch";

export function Evening() {
  const view = useRef<HTMLDivElement>(null);
  const [take, setTake] = useState(0);

  useEffect(() => {
    const scene = view.current;
    if (!scene || !("IntersectionObserver" in window)) {
      setTake(1);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setTake(1);
      observer.disconnect();
    });
    // The trigger sits low enough in the scene for the entrance to be visible.
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="vista">
      <div className="valley-stage">
        <div className="backdrop">
          <Image
            unoptimized
            src="/2027/centum-cellas.webp"
            width={2172}
            height={724}
            alt="At dusk, a stone road winds through the hills past a ruin inspired by the tower of Centum Cellas."
          />
          <svg
            aria-hidden="true"
            className="evening-sky"
            viewBox="0 0 2172 724"
          >
            <Flock dusk />
            <path
              className="meteor"
              d="M0 0h8v6H0zM9-2h10v4H9zM20-4h14v2H20zM36-7h9v2h-9z"
              fill="#fff1ce"
            />
          </svg>
          <div aria-hidden="true" className="road-lights">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="entrance-cue" ref={view} aria-hidden="true" />
        <div className="portrait">
          <div key={take} className={take ? "cameo playing" : "cameo waiting"}>
            <Image
              src="/2027/pedro-serra.webp"
              alt="Pixel portrait of Pedro"
              unoptimized
              width={408}
              height={408}
            />
          </div>
          <button
            type="button"
            className="replay"
            onClick={() => setTake((n) => n + 1)}
            aria-label="Replay Pedro’s entrance and the blackbird’s flight"
            title="Replay the scene"
          />
          <Perch place="shoulder">
            <RolledLetter />
          </Perch>
        </div>
      </div>
    </div>
  );
}

/* The loop is centred on the tip of the shoulder melro’s beak. */
function RolledLetter() {
  return (
    <svg
      className="rolled-letter"
      viewBox="0 0 36 25"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        fill="#eda551"
        d="M17 0h2v3h2v2h2v4h-2V6h-2V4h-2v2h-2v3h-2V5h2V3h2z"
      />
      <path fill="#502033" d="M2 7h32v1h2v10h-2v1H2v-1H0V8h2z" />
      <path fill="#c8743e" d="M2 8h32v1h1v8h-1v1H2v-1H1V9h1z" />
      <path fill="#ffd88b" d="M2 8h31v7H2zM3 16h29v1H3z" />
      <path fill="#fff5ce" d="M2 9h30v3H2zM1 12h1v3H1z" />
      <path
        fill="#a14d2c"
        d="M32 10h2v6h-3v-4h1v2h1v-3h-2V9h1zM4 8h1v2H4zM7 14h2v1H7z"
      />
      <path
        fill="#721628"
        d="M15 7h6v5h2v6h-1v5h-2v-2h-2v-2h-1v3h-2v2h-2v-7h-1v-5h3z"
      />
      <path
        fill="#e6432a"
        d="M16 7h4v5h-4zM14 17h3v3h-2v2h-1zm5 0h2v4h-1v-2h-1z"
      />
      <path fill="#a92326" d="M15 11h6v2h1v4h-2v1h-5v-1h-1v-5h1z" />
      <path fill="#ff7740" d="M15 12h5v1h-4v2h-1z" />
      <path fill="#ffe090" d="M16 12h2v1h-2z" />
    </svg>
  );
}
