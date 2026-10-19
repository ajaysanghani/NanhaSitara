import Link from "next/link";
import { stages } from "@/lib/stages";

// One star per stage, rising and growing from pre-birth to 18.
const points = [
  { x: 34, y: 252, s: 0.75 },
  { x: 116, y: 224, s: 0.85 },
  { x: 198, y: 192, s: 0.95 },
  { x: 280, y: 160, s: 1.05 },
  { x: 362, y: 124, s: 1.18 },
  { x: 444, y: 88, s: 1.32 },
  { x: 526, y: 50, s: 1.5 },
];

// Faint background stars. Fixed positions so server and client render the same.
const dust = [
  [70, 60, 1.4, 0.5],
  [150, 110, 1, 0.35],
  [240, 40, 1.6, 0.45],
  [300, 250, 1.1, 0.3],
  [410, 210, 1.3, 0.35],
  [480, 170, 1, 0.4],
  [540, 230, 1.5, 0.3],
  [30, 150, 1.2, 0.3],
  [350, 30, 1, 0.45],
  [190, 290, 1.3, 0.25],
  [500, 12, 1.1, 0.35],
  [100, 300, 1, 0.3],
] as const;

const sparkle =
  "M0,-12 C1.6,-2.6 2.6,-1.6 12,0 C2.6,1.6 1.6,2.6 0,12 C-1.6,2.6 -2.6,1.6 -12,0 C-2.6,-1.6 -1.6,-2.6 0,-12Z";

export function Constellation() {
  return (
    <svg className="constellation" viewBox="0 0 560 320">
      {dust.map(([x, y, r, o]) => (
        <circle key={`${x}-${y}`} className="constellation-dust" cx={x} cy={y} r={r} opacity={o} />
      ))}
      <polyline
        className="constellation-line"
        pathLength={1}
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
      />
      {points.map((p, i) => {
        const stage = stages[i];
        const label = stage.slug === "pre-birth" ? "Pre-birth" : stage.ages.replace(" years", "");
        return (
          <Link
            key={stage.slug}
            href={`/${stage.slug}`}
            className="constellation-link"
            aria-label={`${stage.title}, ${stage.ages}`}
          >
            <g transform={`translate(${p.x} ${p.y})`}>
              <g className="constellation-star" style={{ animationDelay: `${0.4 + i * 0.2}s` }}>
                <circle className="constellation-glow" r={22 * p.s} />
                <path
                  className="constellation-sparkle"
                  d={sparkle}
                  transform={`scale(${p.s})`}
                  style={{ animationDelay: `${2.4 + i * 0.45}s` }}
                />
              </g>
              <text className="constellation-label" y={30 + 10 * p.s} textAnchor="middle">
                {label}
              </text>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}
