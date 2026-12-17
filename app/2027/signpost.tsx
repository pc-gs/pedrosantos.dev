"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const detours = {
  Lisboa: "Lisboa? Only if we stop for pastéis de nata.",
  Porto: "Porto? I’d fly that far for a francesinha.",
};

type Town = keyof typeof detours;

export function Signpost() {
  const [selected, setSelected] = useState<Town | null>(null);

  function detour(town: Town) {
    return (
      <button
        type="button"
        className={`sign ${town.toLowerCase()}`}
        aria-label={`Ask the melro about ${town}`}
        aria-pressed={selected === town}
        onClick={() => setSelected(selected === town ? null : town)}
      />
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
          if (!event.currentTarget.contains(event.relatedTarget))
            setSelected(null);
        }}
      >
        {detour("Lisboa")}
        <Link
          className="sign home-sign"
          href="/"
          aria-label="Home"
          onFocus={() => setSelected(null)}
        />
        {detour("Porto")}
        <div role="status" className="bird-reply">
          {selected && <span key={selected}>{detours[selected]}</span>}
        </div>
      </div>
    </div>
  );
}
