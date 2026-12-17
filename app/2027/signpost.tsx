"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SignpostBird } from "./signpost-bird";

const detours = {
  Lisboa: "Lisboa? Only if we stop for pastéis de nata.",
  Porto: "Porto? I’d fly that far for a francesinha.",
};

type Town = keyof typeof detours;

export function Signpost() {
  const router = useRouter();
  const [selected, setSelected] = useState<Town | "Home" | null>(null);
  const leaving = selected === "Home";

  useEffect(() => {
    if (!leaving) return;
    // Leave just enough time for a single wingbeat before returning home.
    const timer = window.setTimeout(() => router.push("/"), 280);
    return () => window.clearTimeout(timer);
  }, [leaving, router]);

  function detour(town: Town) {
    return (
      <button
        type="button"
        className={`sign ${town.toLowerCase()}`}
        aria-label={`Ask the melro about ${town}`}
        aria-pressed={selected === town}
        onClick={() => setSelected(selected === town ? null : town)}
      >
        <span className="sign-light" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="crossroads">
      <picture>
        <source
          media="(max-width: 700px)"
          srcSet="/2027/crossroads-mobile.webp"
          width={1254}
          height={1254}
        />
        <Image
          src="/2027/crossroads.webp"
          alt="A blackbird watches over three roads. Lisboa is on the left, Home is straight ahead and Porto is on the right."
          width={2172}
          height={724}
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      {selected && <SignpostBird key={selected} speaking={!leaving} />}
      <div className="road-lights" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div
        className="directions"
        role="group"
        aria-label="Choose a road"
        onKeyDown={(event) => {
          if (event.key === "Escape") setSelected(null);
        }}
        onBlur={(event) => {
          if (!leaving && !event.currentTarget.contains(event.relatedTarget))
            setSelected(null);
        }}
      >
        {detour("Lisboa")}
        <Link
          className="sign home-sign"
          href="/"
          aria-label="Home"
          data-leaving={leaving || undefined}
          onFocus={() => setSelected(null)}
          onNavigate={(event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
              return;
            event.preventDefault();
            setSelected("Home");
          }}
        >
          <span className="sign-light" aria-hidden="true" />
        </Link>
        {detour("Porto")}
        <div role="status" className="bird-reply">
          {selected && !leaving && (
            <span key={selected}>{detours[selected]}</span>
          )}
        </div>
      </div>
    </div>
  );
}
