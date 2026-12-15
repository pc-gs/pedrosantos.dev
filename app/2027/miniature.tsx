"use client";

import { useEffect, useRef } from "react";

export function Miniature({ path }: { path: string }) {
  const frame = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const box = frame.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      box.style.setProperty("--scale", String(entry.contentRect.width / 1280));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  return (
    <span className={"mini mini-" + path} ref={frame} inert aria-hidden="true">
      <iframe
        src={"/2027/" + path}
        title={path}
        width={1280}
        height={960}
        tabIndex={-1}
        loading="lazy"
      />
    </span>
  );
}
