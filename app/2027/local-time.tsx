"use client";
import { useEffect, useState } from "react";
import { Blackbird } from "./blackbird";

export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  if (reduced) return <Blackbird />;
  return (
    <button
      type="button"
      className="motion-toggle"
      aria-label="Pause animations"
      aria-pressed={paused}
      onClick={() => setPaused((wasPaused) => !wasPaused)}
    >
      <Blackbird />
      <span aria-hidden="true">
        {paused ? "Resume motion" : "Pause motion"}
      </span>
    </button>
  );
}

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Lisbon",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return <time>{time}</time>;
}
