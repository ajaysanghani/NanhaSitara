import { stages } from "@/lib/stages";

const points = [
  { x: 40, y: 236, s: 0.8 },
  { x: 132, y: 206, s: 0.9 },
  { x: 224, y: 184, s: 1 },
  { x: 316, y: 148, s: 1.1 },
  { x: 408, y: 122, s: 1.25 },
  { x: 500, y: 86, s: 1.4 },
  { x: 592, y: 48, s: 1.6 },
];

const sparkle =
  "M0,-12 C1.6,-2.6 2.6,-1.6 12,0 C2.6,1.6 1.6,2.6 0,12 C-1.6,2.6 -2.6,1.6 -12,0 C-2.6,-1.6 -1.6,-2.6 0,-12Z";

export function Constellation() {
  return (
    <svg
      className="constellation"
      viewBox="0 0 640 290"
      role="img"
      aria-label="Seven stars rising in a line, one for each stage from pre-birth to 18 years"
    >
      <polyline
        className="constellation-line"
        pathLength={1}
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
      />
      {points.map((p, i) => (
        <g key={stages[i].slug} transform={`translate(${p.x} ${p.y})`}>
          <g className="constellation-star" style={{ animationDelay: `${0.3 + i * 0.18}s` }}>
            <circle className="constellation-glow" r={18 * p.s} />
            <path
              className="constellation-sparkle"
              d={sparkle}
              transform={`scale(${p.s})`}
              style={{ animationDelay: `${2 + i * 0.45}s` }}
            />
          </g>
          <text className="constellation-label" y={34 + 6 * p.s} textAnchor="middle">
            {stages[i].slug === "pre-birth" ? "Pre-birth" : stages[i].ages.replace(" years", "")}
          </text>
        </g>
      ))}
    </svg>
  );
}
