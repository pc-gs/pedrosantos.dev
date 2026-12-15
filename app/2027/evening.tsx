"use client";

import Image from "next/image";
import { useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useRef } from "react";
import { BirdShape } from "./blackbird";

function JourneyEnd() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const view = scene.current;
    if (!view || !("IntersectionObserver" in window)) return;
    const threshold = 0.45;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < threshold) return;
        view.classList.add("arriving");
        watch.disconnect();
      },
      { threshold },
    );
    watch.observe(view);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="road" ref={scene}>
      <div className="road-panorama">
        <Image
          src="/2027/centum-cellas.webp"
          unoptimized
          width={2172}
          height={724}
          alt="At dusk, a stone road winds through the hills past a ruin inspired by the tower of Centum Cellas."
        />
        <svg
          viewBox="0 0 2172 724"
          aria-hidden="true"
          shapeRendering="crispEdges"
        >
          {/* The origin is the top of the boulder to the right of the road. */}
          <g transform="translate(1529 470)">
            <g className="arrival">
              <g transform="scale(2.9) translate(-12 -17)">
                <g className="perched">
                  <BirdShape />
                </g>
                <g className="flying" fill="currentColor">
                  <path d="M0 10h8V8h7V6h6v1h2v5h-3v2H9v-1H5v-1H0z" />
                  <path d="M23 8h4v2h-4z" fill="#ffae4f" />
                  <path d="M20 7h1v2h-1z" fill="#fff5e3" />
                  <path
                    className="wing-up"
                    d="M8 11V8H6V5H4V2H2V-2H1V-5H4v2h3v2h3v3h3v3h2v5z"
                  />
                  <path
                    className="wing-down"
                    d="M8 10v4H6v3H4v3H1v3h4v-1h4v-2h3v-3h2v-3h2v-4z"
                  />
                  <path d="M7 10h8v2H7z" fill="#494462" />
                </g>
              </g>
            </g>
          </g>
        </svg>
        <div className="road-lights" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

export function Evening() {
  const section = useSelectedLayoutSegment();
  // Keep the smaller strip of grass on the archives and individual stories.
  return section ? (
    <div className="meadow" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  ) : (
    <JourneyEnd />
  );
}
