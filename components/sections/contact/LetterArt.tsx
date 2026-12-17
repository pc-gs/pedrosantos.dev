import { PerchedBird } from "@/app/2027/blackbird";

// Miniature of the sunset in the opening scene.
function CastleMark() {
  return (
    <svg
      className="castle-mark"
      viewBox="0 0 124 59"
      aria-hidden="true"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <path
        fill="#ffb174"
        d="M56 8h8v1h2v1h1v2h2v2h1v8h-1v2h-2v2h-2v1h-2v1h-7v-1h-2v-1h-2v-2h-1v-2h-1v-8h1v-2h1v-2h2V9h2z"
      />
      <path fill="#ffdb9c" d="M55 20h15v2H55zm-8 4h16v1H47z" />
      <g opacity=".5">
        <path d="M1 46h5v-2h6v-2h7v-2h5v-2h5v-2h6v2h5v2h4v-1h5v-2h7v-2h8v1H56v2h-6v2h-5v1h-6v-2h-5v-1h-5v1h-4v2h-5v2h-7v2H7v2H1zM93 38h9v-2h5v-2h4v-2h5v1h-4v2h-4v2h-5v2h-10z" />
        <path d="M12 47h4v-2h4v1h-3v2h-5zM21 44h3v1h-3zM27 42h5v1h-5zM37 33h9v1h-9zM43 31h9v1h-9zM89 12h10v1H89zM92 10h13v1H92zM50 20h8v1h-8z" />
      </g>
      <path d="M40 23h3v1h2v1h2v-2h2v-1h3v1h-2v1h-2v2h-4v-1h-2v-1h-2zM29 27h3v1h1v1h1v-1h2v-1h2v1h-2v1h-1v1h-3v-1h-1v-1h-2zM50 15h2v1h2v-1h3v1h-2v1h-3v-1h-2z" />
      <path d="M63 40V26h3v2h2v-3h3v2h2v-3h3v2h2v13zM76 37V14h3v2h2v-3h3v2h2v-3h3v2h2v-1h2v3h2v-2h2v25z" />
      <path
        fill="#ffbc80"
        d="M77 19h3v-1h4v-1h4v18H77zM65 31h4v-1h6v6H65zM90 18h1v1h3v1h2v1h-2v1h-4z"
      />
      <path d="M78 20h2v1h-2zM84 21h2v5h-2zM79 28h3v1h-3zM85 30h2v1h-2zM69 32h2v5h-2zM75 26h3v1h-3zM87 3h1v11h-1zM96 27h7v1h2v9h-8z" />
      <path
        fill="#be4228"
        d="M88 3h5v1h6v1h-2v2h2v1h-6V7h-5zM95 26h2v-2h5v1h2v1h2v2H95z"
      />
      <path fill="#fff4da" d="M98 28h6v8h-6zM90 23h4v1h-4zM92 26h3v1h-3z" />
      <path d="M99 30h1v2h-1zM102 30h1v2h-1zM55 42h-2v-2h-3v1h-1v-5h-3v-3h-2v-2h-1v2h-2v3h-1v9h-6v1h-2v2h-4v2h-5v1h-5v1h7v-1h8v-1h6v-1h5v2h7v-1h3v-2h11v1h8v-2h6v-1h5v-1h7v-2h7v1h8v1h5v1h7v-1h-4v-2h-4v-3h-3v-2h-2v-2h-5v-1H91v-2h-4v2h-5v-1h-7v1h-4v1h-5v-2h-3v2h-3v2h-5z" />
      <path
        fill="#ffdb9c"
        d="M41 37h6v8h-6zM33 48h6v-2h4v3h-5v1h-5zM49 44h5v5h-5zM57 42h7v4h-7zM67 39h6v5h-6zM74 38h7v4h-7zM83 38h7v3h-7zM96 39h6v3h-6z"
      />
      <path d="M43 38h2v3h-2zM43 43h2v3h-2zM51 46h1v2h-1zM58 43h2v2h-2zM62 43h1v3h-1zM70 41h1v2h-1zM76 40h1v2h-1zM86 39h1v2h-1zM59 38h-3v-4h1v-5h1v-3h1v3h1v5h1v5zM108 39h-2v-7h1v-6h1v-3h1v3h1v6h1v9zM114 43V33h1v-5h1v-2h1v6h1v10h2v2h-6z" />
      <path
        fill="#be4228"
        d="M39 36h2v-2h2v-2h2v2h2v2h2v1H39zM48 43h2v-2h4v1h2v2h-8zM56 42v-2h2v-1h5v1h2v2zM65 39v-1h2v-2h5v2h2v1zM75 38v-1h2v-2h3v1h2v2z"
      />
      <path
        opacity=".74"
        d="M6 54h19v1H6zM24 53h10v1H24zM30 55h21v1H30zM41 52h15v1H41zM52 56h17v1H52zM58 51h8v1h-8zM70 51h14v1H70zM77 49h17v1H77zM85 47h13v1H85zM99 46h9v1h-9zM109 48h13v1h-13zM61 53h17v1H61zM89 52h10v1H89zM103 50h6v1h-6z"
      />
    </svg>
  );
}

export function Letterhead({ active = false }: { active?: boolean }) {
  return (
    <div className="letterhead">
      <CastleMark />
      <p className="post-address">
        <span aria-hidden="true">
          <PerchedBird />
        </span>
        Belmonte, Portugal
      </p>
      <h2 id={active ? "post-title" : undefined}>
        {active ? (
          <label htmlFor="letter-body">Dear Pedro,</label>
        ) : (
          "Dear Pedro,"
        )}
      </h2>
    </div>
  );
}

export function Quill() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      width="20"
      height="20"
    >
      <path d="M2 19v-3h2v-2h2v-4h1V7h2V5h2v3h1V4h3V2h4v5h-2v2h-4v1h3v1h-2v2h-4v1H7v1H5v2H4v2z" />
      <path
        d="M6 13h1v-1h1v-1h1v-1h1V9h1v2h-1v1H9v1H8v1H6z"
        fill="var(--paper)"
      />
    </svg>
  );
}

export function PaperRoll({ edge }: { edge: "upper" | "lower" }) {
  return (
    <div className={"paper-roll " + edge} aria-hidden="true">
      <i />
      <i />
    </div>
  );
}

export function SealedLetter() {
  return (
    <div className="dispatch" aria-hidden="true">
      <div className="folded-sheet">
        <div className="bottom-fold" />
        <div className="top-fold">
          <Letterhead />
        </div>
        <div className="wax">
          <svg viewBox="0 0 48 48" shapeRendering="crispEdges">
            <path
              fill="#671621"
              d="M14 2h7V1h9v2h7v3h4v5h4v5h2v8h-1v6h-2v8h-5v4h-4v3h-7v2H18v-2h-6v-3H7v-5H4v-6H2v-6H1v-9h3v-4h3V7h4V4h3z"
            />
            <path
              fill="#b32a22"
              d="M15 3h15v2h6v3h4v4h3v5h2v7h-2v6h-1v6h-5v4h-5v2h-6v2h-7v-2h-6v-3H9v-5H6v-5H4v-6H3v-6h3v-4h3V8h4V6h2z"
            />
            <path
              fill="#ed6041"
              d="M13 8h4V5h12v2h-9v2h-6v3h-3v5H8v7H6v-9h3v-4h4zM34 36h3v-5h2v-4h2v7h-3v4h-4z"
            />
            <path
              fill="#761120"
              d="M17 8h14v2h4v3h3v4h2v12h-2v4h-3v3h-4v2H17v-2h-4v-3h-3v-4H8V17h2v-4h3v-3h4z"
            />
            <path
              fill="#c63726"
              d="M18 11h12v2h4v3h2v4h2v8h-2v4h-3v2h-4v2H19v-2h-4v-2h-3v-4h-2v-9h2v-3h2v-3h4z"
            />
          </svg>
          <PerchedBird />
        </div>
      </div>
    </div>
  );
}

/* The loop is centred on the tip of the shoulder melro’s beak. */
export function RolledLetter() {
  return (
    <svg
      className="rolled-letter"
      viewBox="0 0 36 25"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        fill="#eda551"
        d="M17 0h2v3h2v2h2v4h-2V6h-2V4h-2v2h-2v3h-2V5h2V3h2z"
      />
      <path fill="#502033" d="M2 7h32v1h2v10h-2v1H2v-1H0V8h2z" />
      <path fill="#c8743e" d="M2 8h32v1h1v8h-1v1H2v-1H1V9h1z" />
      <path fill="#ffd88b" d="M2 8h31v7H2zM3 16h29v1H3z" />
      <path fill="#fff5ce" d="M2 9h30v3H2zM1 12h1v3H1z" />
      <path
        fill="#a14d2c"
        d="M32 10h2v6h-3v-4h1v2h1v-3h-2V9h1zM4 8h1v2H4zM7 14h2v1H7z"
      />
      <path
        fill="#721628"
        d="M15 7h6v5h2v6h-1v5h-2v-2h-2v-2h-1v3h-2v2h-2v-7h-1v-5h3z"
      />
      <path
        fill="#e6432a"
        d="M16 7h4v5h-4zM14 17h3v3h-2v2h-1zm5 0h2v4h-1v-2h-1z"
      />
      <path fill="#a92326" d="M15 11h6v2h1v4h-2v1h-5v-1h-1v-5h1z" />
      <path fill="#ff7740" d="M15 12h5v1h-4v2h-1z" />
      <path fill="#ffe090" d="M16 12h2v1h-2z" />
    </svg>
  );
}
