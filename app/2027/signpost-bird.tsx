// Coordinates match the perched melro in both versions of the illustration.
// Only the moving feathers and mandibles are drawn over the original bird.
export function SignpostBird({ speaking }: { speaking: boolean }) {
  return (
    <svg
      className="signpost-bird"
      aria-hidden="true"
      viewBox="0 0 64 48"
      shapeRendering="crispEdges"
      fill="#0b0a1a"
    >
      {/* Four hand-drawn frames, one viewBox apart, hinged at the shoulder. */}
      <g className="post-wings">
        <g>
          <path d="M35 32h-4v2h-6v1h-8v-1h-6v-2H8v-1h3v-1H8v-2H5v-2h6v-1h7v-1h8v1h5v1h3v2h2v3h-1Z" />
          <path
            fill="#43375e"
            d="M9 27h9v-1h9v1h5v2h1v2h-4v-1h-4v-1h-9v-1H9zM15 31h9v1h-9z"
          />
          <path fill="#a37691" d="M6 26h6v-1h7v-1h7v1h-6v1h-7v1H6z" />
          <path fill="#f3b269" d="M6 26h5v1H6z" />
        </g>
        <g transform="translate(64)">
          <path d="M35 31h-3v2h-6v-1h-5v-2h-5v-2h-4v-2H9v-2h5v-1H9v-2H6v-2h5v-1H8v-2H5v-2h6v-1H9v-2h5v2h5v1h6v2h4v3h3v3h2v4h2v4h-1Z" />
          <path
            fill="#292541"
            d="M9 15h7v1h5v1h6v2h2v2h2v2h2v3h1v4h-4v1h-5v-2h-4v-2h-5v-2h7v-1h-4v-2h-4v-2h4v-1h-4v-2H9Z"
          />
          <path
            fill="#52416f"
            d="M13 14h6v1h5v2h4v2h1v2h2v3h1v2h-4v-2h-4v-3h2v-1h-4v-2h-3v-2h-6Z"
          />
          <path
            fill="#b4859a"
            d="M5 14h7v1H5zM9 11h5v2h5v1h-6v-2H9zM19 14h6v1h-6Z"
          />
          <path fill="#ffc47e" d="M9 11h5v1H9zM5 14h3v1H5z" />
        </g>
        <g transform="translate(128)">
          <path d="M34 31h-3v2h-5v-2h-4v-2h-3v-3h-3v-3h-3v-4h3v1h2v-1h-3v-3h-3v-4h2v1h3v-2h-2V8h-1V5h2v2h2v1h2V3h2v2h2v3h2V6h2v4h2v4h2v5h1v4h2v4h1v3h-2Z" />
          <path
            fill="#27233e"
            d="M17 11h3v3h2v2h2v2h3v3h3v-3h1v4h2v4h1v4h-3v1h-5v-2h-3v-3h-3v-3h-2v-2h3v1h2v-2h-3v-3h-2v-3h-1Z"
          />
          <path
            fill="#4a3b69"
            d="M21 6h2v3h2v3h2v3h2v4h-2v-2h-2v-2h-2v-3h-2zM23 23h2v1h2v2h3v1h-4v-1h-2zM27 21h2v1h2v2h-2v-1h-2z"
          />
          <path
            fill="#ab7990"
            d="M12 12h1v3h-1zM14 5h1v3h-1zM16 7h2v2h-2zM20 3h1v4h-1zM24 8h1v3h-1zM26 6h1v3h-1z"
          />
          <path fill="#ffca70" d="M20 3h2v2h-2zM14 5h2v1h-2zM26 6h2v1h-2z" />
        </g>
        <g transform="translate(192)">
          <path d="M35 31h-3v3h-4v2h-4v2h-6v1h-6v-2h2v-1h-4v-2h3v-2h4v-2h3v-2h4v-2h4v-1h5v2h2Z" />
          <path
            fill="#382f54"
            d="M12 34h4v-2h4v-2h4v-2h4v-1h4v2h-3v2h-6v2h-4v1h-3v1h-4Z"
          />
          <path fill="#966b89" d="M13 32h4v-2h3v-2h4v1h-3v2h-3v2h-5z" />
        </g>
      </g>
      {speaking && (
        <g className="post-beak">
          <path d="M42 20h6v1h1v1h-2v4h-3v-1h-2Z" />
          <path
            fill="#ee7b18"
            d="M42 20h6v1h1v1h-7zm0 3h2v1h2v1h2v1h-4v-1h-2Z"
          />
          <path fill="#ffda77" d="M43 20h5v1h-5zm1 4h2v1h-2Z" />
          <path fill="#ffce6b" d="M51 18h1v-1h2v1h-1v1h-2zm1 4h3v1h-3Z" />
        </g>
      )}
    </svg>
  );
}
