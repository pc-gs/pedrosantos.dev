// Three wing poses keep the silhouette crisp at a distance.
function Swallow({
  x,
  y,
  scale,
  delay,
}: {
  x: number;
  y: number;
  scale: number;
  delay: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="wingbeat" style={{ animationDelay: delay + "s" }}>
        <path d="M-15-6h6v2h5v2h3v2h2v-2h3v-2h4v-2h7v2h-4v2H7v2H4v2H2v2h-4V2h-2V0h-3v-2h-4v-2h-4z" />
        <path d="M-16-2h11v1h3v2h4v-2h3v-1h11v2h-9v2H3v2h-6V2h-4V0h-9z" />
        <path d="M-14 7V3h3V1h4v-2H7v2h4v2h3v4h-2V5H8V3H4V2H2v2h-4V2h-2v1h-4v2h-4v2z" />
      </g>
    </g>
  );
}

export function Flock({ dusk = false }: { dusk?: boolean }) {
  return (
    <g fill={dusk ? "#1b1936" : "#211930"} shapeRendering="crispEdges">
      {!dusk && (
        <>
          {/* Under the moving flock, cover only the three silhouettes printed in the sky. */}
          <path d="M2033 169h40v19h-40z" fill="#f9a982" />
          <path d="M1977 198h30v17h-30zM2079 203h24v13h-24z" fill="#faa981" />
        </>
      )}
      <g className={dusk ? "dusk-flock" : "sunset-flock"}>
        <Swallow x={0} y={0} scale={1.18} delay={0} />
        <Swallow x={-60} y={23} scale={0.85} delay={-0.51} />
        <Swallow x={42} y={31} scale={0.72} delay={-0.24} />
      </g>
    </g>
  );
}

export function Blackbird() {
  return (
    <svg viewBox="0 0 38 36" shape-rendering="crispEdges" fill="#171326">
      <path d="M37 20v3h-6v-1h-9v1H12v-1H8v-2H5v-6h2v-2h6v1h2v2h8v2h3v1h6v2Z" />
      <path fill="#ed9346" d="M0 16h2v-1h3v3H0z" />
      <path fill="#fff2b0" d="M8 14h2v2H8z" />
      <path fill="#b46b47" d="M5 14h1v4H5zm2-2h6v1H7zm6 1h2v1h-2z" />
      <path fill="#3c344a" d="M12 17h8v1h4v2h-8v-1h-4z" />
      <g className="upwing">
        <path d="M12 18v-6h2V8h2V5h3V2h5V1h8v2h-2v3h-3v3h-2v3h-3v3h-2v4z" />
        <path
          d="M12 15v-3h2V8h2V5h3V2h5V1h8v1h-7v1h-5v3h-3v3h-2v3h-2v3z"
          fill="#b46b47"
        />
        <path d="M14 16v-3h2v-3h3V7h4v2h-2v3h-2v4z" fill="#413550" />
      </g>
      <g className="downwing">
        <path d="M12 17h8v3h2v3h3v3h2v3h3v3h2v2h-8v-1h-5v-3h-3v-3h-2v-4h-2z" />
        <path d="M13 18h5v2h1v3h2v3h-3v-1h-2v-3h-2z" fill="#40344c" />
      </g>
    </svg>
  );
}

export function PerchedBird() {
  return (
    <svg className="perched" viewBox="0 0 25 19" shapeRendering="crispEdges">
      <path
        fill="currentColor"
        d="M13 1h6v1h2v2h1v5h-2v3h-2v2h-4v2h2v1h-4v-3h-2v2h1v1H7v-1h1v-3H6v-2H4v-1H2V8H0V6h3v1h3v1h2V6h3V3h2z"
      />
      <path d="M7 10h4V9h3V7h-3v1H9v1H7z" fill="#484567" />
      <path fill="#fff3cd" d="M17 3h2v2h-2z" />
      <path fill="#cb4c14" d="M21 5h2v1h2v1h-4z" />
    </svg>
  );
}

// The two poses use the same sprites as the footer and the studio icon.
export function GreetingBird() {
  return (
    <i className="greeting-bird" aria-hidden="true">
      <i className="flight">
        <Blackbird />
        <PerchedBird />
      </i>
    </i>
  );
}
