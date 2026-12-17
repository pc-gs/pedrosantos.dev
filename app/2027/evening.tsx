"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Flock } from "./blackbird";
import { Perch } from "./perch";
import { RolledLetter } from "@/components/sections/contact/LetterArt";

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
