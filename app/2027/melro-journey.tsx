"use client";

import { useEffect, useRef } from "react";
import { Melro } from "./melro";

type Position = { x: number; y: number; size: number };
type Stop = Position & { name: string };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

// Choose a real ledge in the viewport. The bookends are the P and Pedro’s shoulder.
function route(root: HTMLElement) {
  const box = (selector: string) =>
    root.querySelector<HTMLElement>(selector)!.getBoundingClientRect();
  const start = box(".greeting-perch");
  const desk = box(".support-desk");
  const shelves = box(".shelves");
  const writing = box("#writing");
  const end = box(".perch-shoulder");
  const size = Math.min(93, Math.max(65, shelves.width * 0.084));
  const edge = shelves.left + Math.min(90, shelves.width * 0.17);
  const stops: Stop[] = [
    {
      name: "name",
      x: start.left,
      y: start.top,
      size: Math.min(size, innerWidth * 0.146),
    },
    {
      name: "monitor",
      x: desk.left + desk.width * 0.33,
      y: desk.top + desk.height * 0.066,
      size,
    },
    { name: "projects", x: edge, y: shelves.top + 1, size },
  ];
  if (writing.width > shelves.width * 0.9) {
    stops.push({ name: "writing", x: edge, y: writing.top + 1, size });
  }
  stops.push({
    name: "letter",
    x: edge + Math.min(104, shelves.width * 0.18),
    y: shelves.bottom,
    size,
  });
  const shoulder = {
    name: "shoulder",
    x: end.left + end.width / 2,
    y: end.top + (end.height * 46) / 48,
    size: end.width,
  };
  if (shoulder.y <= innerHeight - 12) return shoulder;
  for (const [i, stop] of stops.entries()) {
    const next = stops[i + 1] ?? shoulder;
    const takeOff = i === 0 ? 68 : Math.min(124, innerHeight * 0.24);
    if (stop.y > takeOff || next.y > innerHeight - 25) {
      // A short landscape window can have both ledges out of sight.
      if (stop.y < 48)
        return {
          name: "margin",
          x: shelves.left * 0.5,
          y: innerHeight * 0.28,
          size: Math.min(size, shelves.left * 1.35),
        };
      return stop;
    }
  }
  return shoulder;
}

export function MelroJourney() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = stage.current!;
    const root = layer.parentElement!;
    const actor = layer.firstElementChild as HTMLElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const replay = root.querySelector(".replay")!;
    let frame = 0;
    let last: Position | undefined;
    let destination: string | undefined;
    let flight:
      | {
          from: Position;
          start: number;
          duration: number;
          intro: boolean;
          replay: boolean;
        }
      | undefined;
    let repeat = false;

    function draw(now: number) {
      frame = 0;
      if (motion.matches) {
        delete layer.dataset.state;
        last = destination = flight = undefined;
        return;
      }

      const stop = route(root);
      const landing = stop.name === "shoulder";
      if (destination !== stop.name || repeat) {
        const intro = !last && stop.name === "name";
        const from = last ?? {
          x: innerWidth * 0.82,
          y: intro ? stop.y + 16 : innerHeight * 0.42,
          size: stop.size * 0.42,
        };
        flight = {
          from,
          start: now,
          duration: repeat ? 1450 : intro ? 1550 : landing ? 1150 : 870,
          intro,
          replay: repeat,
        };
        destination = stop.name;
        repeat = false;
      }

      let { x, y, size } = stop;
      let direction = 1;
      let tilt = stop.name === "margin" ? 19 : 0;
      if (flight) {
        const { from, start, duration, intro, replay } = flight;
        const t = Math.min(1, (now - start) / duration);
        const progress = ease(t);
        const lift = Math.sin(t * Math.PI);
        // Level the body before the landing, so the two poses meet exactly.
        tilt = 19 * Math.min(1, t * 9, (1 - t) * 7);
        size = mix(from.size, size, progress);
        y = mix(from.y, y, progress);
        x = mix(from.x, x, progress);
        if (intro) {
          y -= lift * 32;
          direction = t < 0.91 ? -1 : 1;
        } else if (replay) {
          x += Math.min(innerWidth * 0.36, 420) * lift;
          y -= lift * Math.min(innerWidth * 0.19, 210);
          direction = t > 0.5 && t < 0.95 ? -1 : 1;
        } else {
          // Sweep along the outer margin, then flare above the landing spot.
          const margin = Math.max(
            19,
            (innerWidth - Math.min(innerWidth * 0.88, 1120)) * 0.44,
          );
          // On phones, approach the shoulder over the valley, to the right of Pedro.
          const wideLanding = landing && innerWidth > 740;
          const bend = wideLanding
            ? stop.x + size * 0.29
            : landing
              ? innerWidth - margin
              : margin;
          const arc = wideLanding
            ? lift * lift
            : ease(Math.min(1, lift * 1.14));
          if (!wideLanding)
            size = mix(size, Math.min(size, margin * 1.65), arc);
          x = mix(x, bend, arc);
          y -= lift * Math.min(62, Math.max(14, from.y * 0.26));
          if (last && last.x > x && t < 0.92) direction = -1;
        }
        if (t === 1) flight = undefined;
      }

      last = { x, y, size };
      const state =
        flight || stop.name === "margin"
          ? "flying"
          : landing
            ? "landed"
            : "resting";
      if (layer.dataset.state !== state) layer.dataset.state = state;
      actor.style.setProperty("--tilt", `${tilt}deg`);
      actor.style.transform = `translate3d(${x}px,${y + scrollY}px,0) scale(${(direction * size) / 64},${size / 64}) translate(-32px,-46px)`;
      if (flight) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function playAgain() {
      repeat = true;
      schedule();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    replay.addEventListener("click", playAgain);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      replay.removeEventListener("click", playAgain);
    };
  }, []);

  return (
    <div className="journey" ref={stage} aria-hidden="true">
      <div className="traveller">
        <Melro speaking={false} />
      </div>
    </div>
  );
}
