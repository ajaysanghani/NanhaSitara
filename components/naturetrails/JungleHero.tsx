import s from "./naturetrails.module.css";

// Fixed maths rather than Math.random, so every build draws the same forest.
const wobble = (i: number, seed: number) => Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) % 1;

function Treeline({ y, step, size, seed, className }: { y: number; step: number; size: number; seed: number; className: string }) {
  const trees = Array.from({ length: Math.ceil(1240 / step) }, (_, i) => {
    const h = Math.round(size * (0.7 + wobble(i, seed) * 0.7));
    const r = Math.round(size * (0.3 + wobble(i, seed + 1) * 0.18));
    return { x: Math.round(i * step - 20 + wobble(i, seed + 2) * step * 0.5), h, r };
  });
  return (
    <g className={className}>
      {trees.map(({ x, h, r }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <rect x={-2} y={-h} width={4} height={h + 20} />
          <ellipse cy={-h} rx={r} ry={r * 0.85} />
          <ellipse cx={-r * 0.6} cy={-h + r * 0.6} rx={r * 0.75} ry={r * 0.55} />
          <ellipse cx={r * 0.65} cy={-h + r * 0.5} rx={r * 0.7} ry={r * 0.55} />
        </g>
      ))}
      <rect x={-20} y={y - 6} width={1240} height={420 - y + 6} />
    </g>
  );
}

function Hiker({ x, scale, shirt, pack, stick, delay = 0 }: { x: number; scale: number; shirt: string; pack: string; stick?: boolean; delay?: number }) {
  const step = { animationDelay: `${delay}s` };
  return (
    <g transform={`translate(${x} 346) scale(${scale})`}>
      <g className={s.bob} style={step}>
        <line className={s.legA} style={step} x1={0} y1={-32} x2={6} y2={0} />
        <line className={s.legB} style={step} x1={0} y1={-32} x2={-6} y2={0} />
        <rect x={-15} y={-62} width={12} height={25} rx={5} fill={pack} />
        <path d="M-6,-64 Q0,-69 6,-64 L8,-32 L-7,-32Z" fill={shirt} />
        <path d="M2,-58 L12,-46" stroke={shirt} strokeWidth={5} strokeLinecap="round" />
        {stick ? <path d="M13,-54 L18,0" stroke="#d9b27a" strokeWidth={2.5} strokeLinecap="round" /> : null}
        <circle cx={1} cy={-76} r={8.5} fill="#8a5636" />
        <path d="M-9,-78 A10,10 0 0 1 11,-78 L17,-77 L-9,-76Z" fill={pack} />
      </g>
    </g>
  );
}

function Bird({ x, y, scale, delay }: { x: number; y: number; scale: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className={s.wing} style={{ animationDelay: `${delay}s` }} d="M-14,-5 Q-6,-9 0,0 Q6,-9 14,-5" />
    </g>
  );
}

export function JungleHero() {
  return (
    <svg className={s.scene} viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="nt-sun">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className={s.sun}>
        <circle cx={790} cy={165} r={210} fill="url(#nt-sun)" />
        <circle cx={790} cy={165} r={50} fill="#ffc65c" />
      </g>
      <g className={s.flock}>
        <Bird x={640} y={90} scale={1} delay={0} />
        <Bird x={682} y={70} scale={0.8} delay={0.25} />
        <Bird x={606} y={66} scale={0.7} delay={0.5} />
        <Bird x={724} y={100} scale={0.65} delay={0.1} />
      </g>

      <path className={s.hillFar} d="M0,240 Q140,150 290,215 T560,190 T830,215 T1040,150 T1200,200 V420 H0Z" />
      <Treeline className={s.treesFar} y={272} step={34} size={44} seed={3} />
      <path className={s.mist} d="M-60,262 Q180,232 420,258 T900,250 T1260,260 V296 H-60Z" />
      <Treeline className={s.treesMid} y={314} step={58} size={66} seed={8} />

      {/* Clearing and trail */}
      <path className={s.ground} d="M0,334 Q300,312 620,342 T1200,332 V420 H0Z" />
      <path className={s.path} d="M0,356 Q300,336 620,358 T1200,350" />

      <g className={s.family}>
        <Hiker x={470} scale={0.95} shirt="#d8572a" pack="#7c2d12" delay={-0.1} />
        <Hiker x={528} scale={0.82} shirt="#f5a524" pack="#2b3990" delay={-0.35} />
        <Hiker x={584} scale={0.88} shirt="#e8ebfa" pack="#b4412a" delay={-0.2} />
        <Hiker x={640} scale={0.8} shirt="#6fb7d6" pack="#8f5300" delay={-0.45} />
        <Hiker x={702} scale={1.02} shirt="#aab5ff" pack="#f5a524" stick delay={0} />
      </g>

      {/* A tiger watching from the grass. Easy to miss, as in life. */}
      <g transform="translate(985 356)">
        <path d="M-30,-22 Q-34,-42 -20,-40 L-10,-33 H10 L20,-40 Q34,-42 30,-22 Q36,2 16,18 H-16 Q-36,2 -30,-22Z" fill="#d97a26" />
        <path d="M-14,2 Q0,-10 14,2 Q14,18 0,18 Q-14,18 -14,2Z" fill="#fbe6c6" />
        <path d="M-5,1 H5 L0,7Z" fill="#3a1c10" />
        <path
          d="M0,-32 V-20 M-7,-31 L-5,-22 M7,-31 L5,-22 M-30,-12 L-20,-10 M30,-12 L20,-10 M-30,-2 L-20,-2 M30,-2 L20,-2"
          stroke="#3a1c10"
          strokeWidth={3.4}
          strokeLinecap="round"
        />
        <g className={s.eyes}>
          <ellipse cx={-12} cy={-12} rx={5} ry={4} fill="#ffe27a" />
          <ellipse cx={12} cy={-12} rx={5} ry={4} fill="#ffe27a" />
          <circle cx={-12} cy={-12} r={2} fill="#14100c" />
          <circle cx={12} cy={-12} r={2} fill="#14100c" />
        </g>
      </g>

      {/* Foreground grass */}
      <path className={s.front} d="M0,392 Q200,374 420,394 T820,392 T1200,380 V420 H0Z" />
      <g className={s.front}>
        {Array.from({ length: 76 }, (_, i) => {
          const x = i * 16;
          const tall = x > 920 && x < 1050 ? 16 : 0;
          const h = Math.round(20 + wobble(i, 5) * 30 + tall);
          const lean = Math.round((wobble(i, 6) - 0.5) * 22);
          return (
            <path
              key={x}
              className={s.blade}
              style={{ animationDelay: `${-(i % 9) * 0.5}s` }}
              d={`M${x - 5},414 Q${x},${400 - h * 0.6} ${x + lean},${400 - h} Q${x + 5},${400 - h * 0.5} ${x + 6},414Z`}
            />
          );
        })}
      </g>

      {[
        [120, 330], [250, 372], [390, 318], [560, 384], [810, 326], [900, 368], [1110, 322],
      ].map(([x, y], i) => (
        <circle key={x} className={s.firefly} style={{ animationDelay: `${i * -0.9}s` }} cx={x} cy={y} r={2.6} />
      ))}
    </svg>
  );
}
