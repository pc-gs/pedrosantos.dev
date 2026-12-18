"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  canTrack,
  githubRepo,
  track,
  trackerReady,
  viewPage,
} from "@/lib/analytics";

function onLink(event: MouseEvent) {
  if (event.button > 1 || !(event.target instanceof Element)) return;
  const link = event.target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return;
  const repo = githubRepo(link);
  if (repo) track({ name: "github_repo_click", data: { repo } });
}

export function Analytics({ websiteId }: { websiteId: string }) {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!canTrack()) return;
    setEnabled(true);
    document.addEventListener("click", onLink, true);
    document.addEventListener("auxclick", onLink, true);
    return () => {
      document.removeEventListener("click", onLink, true);
      document.removeEventListener("auxclick", onLink, true);
    };
  }, []);

  useEffect(() => {
    if (canTrack()) viewPage(pathname);
  }, [pathname]);

  // Only App Router path changes count. Never track a prefetch, filter or hash.
  return enabled ? (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      data-auto-track="false"
      data-do-not-track="true"
      data-exclude-search="true"
      data-exclude-hash="true"
      onReady={trackerReady}
    />
  ) : null;
}

// Reaching the last line is a reading signal, not proof someone read every word.
export function ReadingEnd({ kind, slug }: { kind: string; slug: string }) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!marker.current || !canTrack() || !("IntersectionObserver" in window))
      return;
    let timer: number | undefined;
    let atEnd = false;
    function update() {
      window.clearTimeout(timer);
      if (!atEnd || document.hidden) return;
      timer = window.setTimeout(() => {
        stop();
        track({ name: "article_end", data: { kind, slug } });
      }, 3000);
    }
    const observer = new IntersectionObserver(([entry]) => {
      atEnd = entry.isIntersecting;
      update();
    });
    function stop() {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    }
    observer.observe(marker.current);
    document.addEventListener("visibilitychange", update);
    return stop;
  }, [kind, slug]);

  return (
    <span ref={marker} aria-hidden="true" style={{ display: "block", height: 1 }} />
  );
}
