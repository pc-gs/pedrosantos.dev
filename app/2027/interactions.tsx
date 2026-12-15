"use client";
import { useState } from "react";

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

export function SupportDesk() {
  const [restarts, setRestarts] = useState(0);
  const happy = restarts % 2 === 1;
  return (
    <button
      type="button"
      className="support-desk"
      aria-label="Restart the little computer"
      onClick={() => setRestarts((n) => n + 1)}
    >
      <span className="desk-response" aria-live="polite">
        {restarts > 0 && (
          <span key={restarts}>
            {happy ? "Turning it off and on worked!" : "Please stop. I’m fine."}
          </span>
        )}
      </span>
      <svg viewBox="0 0 98 78" aria-hidden="true" shapeRendering="crispEdges">
        {/* A CRT, a floppy drive and a keyboard share the same pixel grid. */}
        <path fill="#080d21" d="M4 62h87v4h5v5h-9v2H67v3H9v-3H2v-8h2z" />
        <path
          fill="#645376"
          d="M13 44H7V34H4V19H2v16h2v10h2v2h7zm60 9h12v-2h6v2h3v7h-3v5h-2v-7h2v-4h-5v2H73z"
        />
        <path fill="#bc7e66" d="M13 5h47v2h9v2h4v33h-3v2H55v4H14v-5h-3V7h2z" />
        <path fill="#85586a" d="M61 10h10v32h-9v2H56V12h5z" />
        <path
          fill="#503858"
          d="M65 15h1v9h-1zm3 0h1v9h-1zm3 0h1v9h-1zM18 42h42v6H18z"
        />
        <path fill="#edb57e" d="M12 5h45v2h3v35h-2v2H12v-2H9V7h3z" />
        <path fill="#ffdfa1" d="M12 5h45v2H12v34H9V7h3zM14 38h41v1H14z" />
        <path fill="#ad6b58" d="M15 10h38v2h2v24h-2v2H15v-2h-2V12h2z" />
        <path fill="#322943" d="M17 11h34v2h2v21h-2v2H17v-2h-2V13h2z" />
        <path fill="#162137" d="M19 13h30v2h2v17h-2v2H19v-2h-2V15h2z" />
        <path fill="#283852" d="M19 14h29v1H26v1h-4v2h-2v9h-2V16h1z" />
        <g key={restarts} className={restarts ? "boot" : ""} fill="#92edc3">
          {happy ? (
            <path d="M26 18h3v5h-3zm13 0h3v5h-3zm-13 8h3v2h10v-2h3v2h-3v2H29v-2h-3z" />
          ) : (
            <>
              <path d="M23 18h3v2h3v2h3v3h-3v2h-3v2h-3v-3h3v-2h2v-1h-2v-2h-3z" />
              <path className="terminal-cursor" d="M34 27h10v2H34z" />
            </>
          )}
        </g>
        <path fill="#98615c" d="M46 40h8v2h-8zm-31 0h6v2h-6zM20 45h34v2H20z" />
        <path fill="#ef754c" d="M16 40h3v2h-3z" />
        <path fill="#98606a" d="M6 48h69v2h4v12h-2v2H6z" />
        <path fill="#f3bf85" d="M6 47h54v14H5V48h1z" />
        <path fill="#ffe2a9" d="M6 47h67v1H7v12H5V48h1z" />
        <path
          fill="#714960"
          d="M8 50h10v8H8zm22 1h26v6H30zM64 51h11v1H64zm0 3h11v1H64zm0 3h11v1H64z"
        />
        <path fill="#372742" d="M32 52h22v3H32zM10 52h6v4h-6z" />
        <path fill="#abffc4" d="M11 52h4v3h-4z" />
        <path fill="#ffdf92" d="M50 55h4v2h-4z" />
        <path fill="#996169" d="M9 62h48v2h3v3h3v3h2v4H3v-5h2v-4h4z" />
        <path fill="#f3b37f" d="M10 61h46v2h3v3h3v3h2v2H4v-3h2v-3h2v-2h2z" />
        <path
          fill="#774960"
          d="M11 63h7v1h-7zm9 0h9v1h-9zm11 0h23v1H31zM9 66h9v1H9zm11 0h22v1H20zm24 0h12v1H44zM7 69h8v1H7zm11 0h21v1H18zm24 0h16v1H42z"
        />
        <path fill="#ffde9e" d="M10 61h46v1H10zm-6 10h59v1H4z" />
        <path fill="#bd7868" d="M79 61h9v2h3v4h2v3H76v-7h3z" />
        <path fill="#f8c78b" d="M79 61h6v3h3v3H76v-4h3z" />
        <path fill="#85586a" d="M81 61h1v4h-1z" />
        {happy && (
          <path
            className="desk-heart"
            fill="#ff936d"
            d="M78 11h4v2h2v-2h4v2h2v4h-2v2h-2v2h-2v2h-2v-2h-2v-2h-2v-2h-2v-4h2z"
          />
        )}
      </svg>
    </button>
  );
}
