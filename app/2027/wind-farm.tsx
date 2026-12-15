import { Flock } from "./blackbird";
// Coordinates use the original 2172 × 724 panorama. The mobile crop sees
// the eastern end of the ridge, just below the sun.
function Turbine({
  x,
  y,
  scale,
  period,
  offset,
}: {
  x: number;
  y: number;
  scale: number;
  period: number;
  offset: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-3 0L-1.6-60H2L3.5 0Z" fill="#965470" />
      <path d="M1 0V-59H2L3.5 0Z" fill="#ffd493" />
      <path d="M-6-63H3V-57H-6Z" fill="#a75b73" />
      <path d="M-5-64H3V-62H-5Z" fill="#ffe2af" />
      <g transform="translate(0 -60)">
        <g
          className="rotor"
          style={{
            animationDuration: period + "s",
            animationDelay: -offset + "s",
          }}
        >
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M-1 0L-3-11 -1-28 1-41 2-41 2-11 1 0Z" fill="#a05d74" />
              <path d="M0-5L1-41H2V-11L1-5Z" fill="#ffe4ae" />
            </g>
          ))}
        </g>
        <rect x="-3" y="-3" width="6" height="6" fill="#89506b" />
        <rect x="-1" y="-3" width="4" height="4" fill="#ffe2a1" />
      </g>
    </g>
  );
}

export function WindFarm() {
  return (
    <svg aria-hidden="true" viewBox="0 0 2172 724" className="wind-farm">
      <defs>
        <radialGradient id="sunlight">
          <stop offset="50%" stopColor="#fff5ad" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#ffde7f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle
        className="sun-haze"
        cx="1486"
        cy="349"
        r="115"
        fill="url(#sunlight)"
      />
      <g className="high-clouds" shapeRendering="crispEdges">
        <path
          fill="#ffc288"
          d="M1080 172h38v-4h17v-6h44v4h23v5h53v4h-175zm179 5h24v3h-24z"
        />
        <path fill="#ffd28c" d="M1110 173h74v3h-74zm86-4h33v3h-33z" />
      </g>
      <g className="low-clouds" shapeRendering="crispEdges">
        <path
          fill="#ffc38d"
          d="M1593 315h33v-3h26v-4h41v4h17v3h42v3h-159zm-37 5h30v2h-30z"
        />
        <path fill="#ffe59a" d="M1609 317h83v3h-83zm94-3h12v3h-12z" />
      </g>
      <Flock />
      <g className="river-glints" fill="#ffefb0" shapeRendering="crispEdges">
        <path d="M789 652h13v3h-13zM817 647h7v2h-7zM719 619h16v2h-16z" />
        <path d="M741 673h16v3h-16zM774 656h9v2h-9zM824 629h12v2h-12z" />
        <path d="M723 666h14v2h-14zM875 598h18v2h-18zM814 645h9v2h-9z" />
      </g>
      <g className="west-ridge">
        <Turbine x={988} y={478} scale={0.82} period={8.8} offset={2.2} />
        <Turbine x={1086} y={456} scale={1.02} period={9.8} offset={0.5} />
        <Turbine x={1190} y={468} scale={0.73} period={8.4} offset={4} />
      </g>
      <g className="east-ridge">
        <Turbine x={1269} y={445} scale={1} period={9.8} offset={0.5} />
        <Turbine x={1370} y={459} scale={0.84} period={9.2} offset={2.2} />
        <Turbine x={1449} y={472} scale={0.58} period={8.3} offset={5} />
      </g>
    </svg>
  );
}
