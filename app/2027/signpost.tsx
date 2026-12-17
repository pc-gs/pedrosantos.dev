"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const detours = {
  Porto: "I’d fly that far for a francesinha.",
  Lisboa: "Only if we stop for pastéis de nata.",
};

type Town = keyof typeof detours;

export function Signpost() {
  const [selected, setSelected] = useState<Town | null>(null);

  function detour(town: Town) {
    const open = selected === town;
    return (
      <div className={town.toLowerCase()}>
        <button
          type="button"
          className="sign"
          aria-label={`Ask the melro about ${town}`}
          aria-expanded={open}
          aria-controls={`reply-${town}`}
          aria-describedby={open ? `reply-${town}` : undefined}
          onClick={() => setSelected(open ? null : town)}
        />
        <div id={`reply-${town}`} className="bird-reply" hidden={!open}>
          <span>{detours[town]}</span>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${town}%2C%20Portugal`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {town} on Maps <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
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
          alt="A blackbird watches over three roads. Porto is left, Lisboa is right, and the lantern lights the road straight home to Belmonte."
          width={2172}
          height={724}
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
      </picture>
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
          if (event.key === "Escape" && selected) {
            event.currentTarget
              .querySelector<HTMLButtonElement>('[aria-expanded="true"]')
              ?.focus();
            setSelected(null);
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setSelected(null);
        }}
      >
        {detour("Porto")}
        <Link
          className="sign belmonte-sign"
          href="/"
          aria-label="Belmonte — back home"
          onFocus={() => setSelected(null)}
        />
        {detour("Lisboa")}
      </div>
    </div>
  );
}
