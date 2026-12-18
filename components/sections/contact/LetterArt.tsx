import { CastleMark } from "@/app/2027/castle-mark";
import { PerchedBird } from "@/app/2027/blackbird";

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
