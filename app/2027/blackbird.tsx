export function Blackbird() {
  return (
    <svg
      viewBox="0 0 25 19"
      className="blackbird"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <BirdShape />
    </svg>
  );
}

export function BirdShape() {
  return (
    <>
      <path
        fill="currentColor"
        d="M13 1h6v1h2v2h1v5h-2v3h-2v2h-4v2h2v1h-4v-3h-2v2h1v1H7v-1h1v-3H6v-2H4v-1H2V8H0V6h3v1h3v1h2V6h3V3h2z"
      />
      <path d="M7 10h4V9h3V7h-3v1H9v1H7z" fill="#484567" />
      <path className="bird-eye" fill="#fff3cd" d="M17 3h2v2h-2z" />
      <path fill="#cb4c14" d="M21 5h2v1h2v1h-4z" />
    </>
  );
}
