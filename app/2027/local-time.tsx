"use client";
import { useEffect, useState } from "react";

export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="motion-toggle"
      aria-label="Pause animations"
      aria-pressed={paused}
      onClick={() => setPaused((wasPaused) => !wasPaused)}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
        shapeRendering="crispEdges"
      >
        <path
          d={
            paused
              ? "M3 1h2v1h2v1h2v2h2v1h2v1h2v2h-2v1h-2v1H9v2H7v1H5v1H3z"
              : "M3 2h4v12H3zm6 0h4v12H9z"
          }
        />
      </svg>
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
  return (
    <time aria-label={time ? "Local time in Belmonte, " + time : undefined}>
      {time}
    </time>
  );
}
