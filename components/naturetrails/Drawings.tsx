import type { GroupScene, Sky, Specimen } from "@/lib/naturetrails";
import s from "./naturetrails.module.css";

const leaf = "M0,0 C10,-16 32,-18 44,-4 C32,10 12,12 0,0Z";

/** A sleeping phone, slowly taken over by a vine. */
export function SleepingPhone() {
  const leaves = [
    { x: 92, y: 322, r: -150 }, { x: 150, y: 288, r: -20 }, { x: 236, y: 252, r: 24 }, { x: 214, y: 206, r: -130 },
    { x: 120, y: 184, r: 190 }, { x: 88, y: 138, r: -120 }, { x: 160, y: 104, r: -30 }, { x: 236, y: 76, r: -10 },
  ];
  return (
    <svg className={s.phone} viewBox="0 0 320 380" role="img" aria-label="A phone with its screen off, with a vine growing around it and a small bird perched on top">
      <ellipse cx={160} cy={356} rx={128} ry={14} className={s.phoneSoil} />
      <g transform="rotate(-5 160 200)">
        <rect x={86} y={48} width={148} height={296} rx={24} className={s.phoneBody} />
        <rect x={95} y={58} width={130} height={276} rx={16} className={s.phoneScreen} />
        <g className={s.phoneSleep} transform="translate(-8 -22)">
          <path d="M146,176 q9,9 18,0 M170,176 q9,9 18,0" />
          <path d="M160,200 q7,6 14,0" />
        </g>
        <g className={s.zzz}>
          <text x={188} y={148} fontSize={18}>z</text>
          <text x={201} y={132} fontSize={13}>z</text>
        </g>
      </g>
      <path
        className={s.vine}
        pathLength={1}
        d="M54,356 C70,300 150,318 214,274 C284,226 206,196 134,196 C58,196 62,140 122,122 C180,104 214,112 258,62"
      />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}>
          <path className={s.vineLeaf} style={{ "--i": i } as React.CSSProperties} d={leaf} />
        </g>
      ))}
      <g transform="translate(128 26)" className={s.perched}>
        <path d="M-22,8 L-44,18 L-24,18Z" fill="#1d5c80" />
        <ellipse cx={-4} cy={8} rx={22} ry={14} fill="#2f86b5" />
        <path d="M-16,4 Q0,0 6,14 Q-10,18 -16,4Z" fill="#1d5c80" />
        <circle cx={14} cy={-5} r={11} fill="#2f86b5" />
        <path d="M24,-7 L38,-3 L24,0Z" fill="#f5a524" />
        <circle cx={17} cy={-7} r={2} fill="#0b1a20" />
        <path d="M2,14 Q12,18 17,6 Q10,4 2,14Z" fill="#f2b06a" />
      </g>
    </svg>
  );
}

const skies: Record<Sky, { top: string; hill: string; orb: [number, number, string] }> = {
  dawn: { top: "#f2a65a", hill: "#2b5a48", orb: [32, 62, "#ffe1a0"] },
  morning: { top: "#f8cf8a", hill: "#2f7d4f", orb: [32, 42, "#fff2cc"] },
  day: { top: "#a9d8e6", hill: "#38895a", orb: [44, 26, "#ffd766"] },
  noon: { top: "#8ecbe0", hill: "#2f7d4f", orb: [54, 20, "#ffd766"] },
  dusk: { top: "#e0793f", hill: "#234a40", orb: [70, 52, "#ffc65c"] },
  night: { top: "#141b4d", hill: "#0d2a2a", orb: [66, 28, "#f4efd9"] },
};

/** The same small landscape through the day. */
export function SkyBadge({ sky }: { sky: Sky }) {
  const { top, hill, orb } = skies[sky];
  const id = `nt-${sky}`;
  return (
    <svg className={s.badge} viewBox="0 0 100 100" aria-hidden="true">
      <clipPath id={id}>
        <circle cx={50} cy={50} r={48} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={100} height={100} fill={top} />
        <circle cx={orb[0]} cy={orb[1]} r={10} fill={orb[2]} />
        {sky === "night" ? (
          <g fill="#f4efd9">
            <circle cx={24} cy={24} r={1.5} />
            <circle cx={40} cy={38} r={1.2} />
            <circle cx={46} cy={16} r={1.5} />
            <circle cx={82} cy={46} r={1.2} />
          </g>
        ) : null}
        <path d="M0,70 Q26,52 52,68 T100,60 V100 H0Z" fill={hill} />
        <path d="M24,80 V56 M74,78 V52" stroke="#14302a" strokeWidth={3} />
        <circle cx={24} cy={54} r={10} fill="#14302a" />
        <circle cx={74} cy={50} r={12} fill="#14302a" />
        <path d="M0,82 Q50,72 100,84 V100 H0Z" fill="#14302a" />
      </g>
    </svg>
  );
}

const drawings: Record<Specimen, React.ReactNode> = {
  pugmark: (
    <g fill="#7a4a26">
      <path d="M100,72 C122,72 138,92 134,108 C130,122 114,116 100,116 C86,116 70,122 66,108 C62,92 78,72 100,72Z" />
      <ellipse cx={58} cy={68} rx={11} ry={15} transform="rotate(-24 58 68)" />
      <ellipse cx={84} cy={46} rx={11} ry={16} transform="rotate(-8 84 46)" />
      <ellipse cx={116} cy={46} rx={11} ry={16} transform="rotate(8 116 46)" />
      <ellipse cx={142} cy={68} rx={11} ry={15} transform="rotate(24 142 68)" />
    </g>
  ),
  langur: (
    <g>
      <path d="M10,104 Q90,90 190,100" stroke="#6b4a2f" strokeWidth={9} strokeLinecap="round" fill="none" />
      <path d="M128,94 C158,96 156,130 136,138" stroke="#9aa0a6" strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M82,97 Q74,58 100,56 Q132,58 130,97Z" fill="#aeb4ba" />
      <path d="M90,68 Q74,82 82,98" stroke="#9aa0a6" strokeWidth={9} strokeLinecap="round" fill="none" />
      <circle cx={96} cy={42} r={21} fill="#d5d9dc" />
      <ellipse cx={92} cy={45} rx={13} ry={14} fill="#2b2b2e" />
      <circle cx={87} cy={41} r={2.2} fill="#f7b240" />
      <circle cx={97} cy={41} r={2.2} fill="#f7b240" />
      <ellipse cx={91} cy={52} rx={4} ry={3} fill="#d8785c" />
      <path d="M62,34 Q54,44 60,56 M50,28 Q38,44 48,62" stroke="#d8572a" strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M170,98 q10,-26 26,-24 q-4,22 -26,24Z M24,102 q-6,-26 -22,-26 q0,22 22,26Z" fill="#2f7d4f" />
    </g>
  ),
  banyan: (
    <g>
      <g stroke="#6b4a2f" strokeLinecap="round" fill="none">
        <path d="M100,134 V66" strokeWidth={20} />
        <path d="M100,86 Q70,74 50,58 M100,86 Q132,74 152,58" strokeWidth={9} />
        <path d="M58,62 V134 M144,62 V134" strokeWidth={6} />
        <path d="M36,64 V112 M76,74 V126 M124,74 V122 M166,64 V106" strokeWidth={3} />
      </g>
      <g fill="#2f7d4f">
        <ellipse cx={100} cy={38} rx={56} ry={28} />
        <ellipse cx={46} cy={50} rx={38} ry={22} />
        <ellipse cx={156} cy={50} rx={38} ry={22} />
      </g>
      <g fill="#4a9e69">
        <ellipse cx={90} cy={30} rx={34} ry={13} />
        <ellipse cx={42} cy={44} rx={20} ry={8} />
        <ellipse cx={156} cy={43} rx={20} ry={8} />
      </g>
      <path d="M14,136 H186" stroke="#6b4a2f" strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  termite: (
    <g>
      <path d="M44,136 Q54,94 66,92 Q70,58 82,64 Q88,14 102,18 Q114,18 116,58 Q130,50 134,86 Q148,92 158,136Z" fill="#b3673a" />
      <path d="M102,18 Q114,18 116,58 Q130,50 134,86 Q148,92 158,136 H112 Q118,80 102,18Z" fill="#94512b" />
      <g fill="#5e3018">
        <ellipse cx={92} cy={78} rx={4} ry={6} />
        <ellipse cx={80} cy={108} rx={4} ry={6} />
        <ellipse cx={112} cy={112} rx={4} ry={6} />
      </g>
      <g fill="#5e3018">
        {[18, 34, 168, 184].map((x) => (
          <g key={x}>
            <circle cx={x} cy={132} r={3} />
            <ellipse cx={x - 6} cy={132} rx={4.5} ry={3} />
          </g>
        ))}
      </g>
      <path d="M8,138 H192" stroke="#6b4a2f" strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  leaf: (
    <g>
      <g transform="rotate(-24 100 80)">
        <path d="M36,80 C60,26 134,28 170,80 C134,130 60,132 36,80Z" fill="#c9772b" />
        <path
          d="M18,80 H166 M66,80 L84,50 M66,80 L84,110 M94,80 L114,46 M94,80 L114,114 M122,80 L140,56 M122,80 L140,104"
          stroke="#8a4a16"
          strokeWidth={3.5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <path d="M150,136 V112 M150,122 Q138,120 134,108 Q148,106 150,120 M150,116 Q152,102 166,102 Q166,116 150,118" stroke="#2f7d4f" strokeWidth={3} fill="#4a9e69" strokeLinejoin="round" />
      <path d="M116,138 H184" stroke="#6b4a2f" strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  stars: (
    <g>
      <rect x={14} y={8} width={172} height={130} rx={18} fill="#141b4d" />
      {/* Orion */}
      <path d="M72,30 L118,36 L104,72 L122,112 L76,106 L88,78Z M88,78 L104,72" stroke="#f5a524" strokeOpacity={0.55} strokeWidth={1.8} fill="none" />
      <g fill="#ffe1a0">
        {[[72, 30, 4.5], [118, 36, 3.5], [88, 78, 3], [96, 75, 3], [104, 72, 3], [122, 112, 4.5], [76, 106, 3.5]].map(([x, y, r], i) => (
          <circle key={i} className={s.star} style={{ animationDelay: `${i * -0.6}s` }} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g fill="#c9cfee">
        <circle cx={38} cy={58} r={1.6} />
        <circle cx={150} cy={28} r={1.8} />
        <circle cx={160} cy={82} r={1.5} />
        <circle cx={46} cy={110} r={1.5} />
        <circle cx={142} cy={58} r={1.3} />
      </g>
    </g>
  ),
};

export function SpecimenDrawing({ specimen }: { specimen: Specimen }) {
  return (
    <svg className={s.specimen} viewBox="0 0 200 146" aria-hidden="true">
      {drawings[specimen]}
    </svg>
  );
}

function Person({ x, y = 128, k = 1, shirt }: { x: number; y?: number; k?: number; shirt: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-5,0 V-18 M5,0 V-18" stroke="#1b2b3a" strokeWidth={6} strokeLinecap="round" />
      <path d="M-11,-16 V-34 Q-11,-44 0,-44 Q11,-44 11,-34 V-16Z" fill={shirt} />
      <circle cy={-54} r={9} fill="#8a5636" />
      <path d="M-9,-55 A9,9 0 0 1 9,-55 Q0,-60 -9,-55Z" fill="#1d1713" />
    </g>
  );
}

const scenes: Record<GroupScene, React.ReactNode> = {
  school: (
    <g>
      <rect x={60} y={52} width={160} height={78} fill="#f3d9ad" />
      <path d="M50,54 L140,18 L230,54Z" fill="#c4552d" />
      <circle cx={140} cy={40} r={8} fill="#fff7e6" />
      <rect x={126} y={90} width={28} height={40} fill="#7c4a24" />
      {[74, 100, 164, 190].map((x) => (
        <rect key={x} x={x} y={68} width={16} height={18} rx={2} fill="#6fb7d6" />
      ))}
      <Person x={44} shirt="#2b3990" k={0.8} />
      <Person x={250} shirt="#f5a524" />
      <Person x={226} shirt="#2b3990" k={0.78} />
    </g>
  ),
  society: (
    <g>
      <rect x={52} y={30} width={62} height={100} fill="#aab5ff" />
      <rect x={116} y={10} width={66} height={120} fill="#7f8de0" />
      <rect x={184} y={44} width={54} height={86} fill="#c5ccff" />
      {[[62, 42], [86, 42], [62, 64], [86, 64], [128, 22], [154, 22], [128, 44], [154, 44], [128, 66], [154, 66], [194, 56], [216, 56]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={14} height={13} rx={2} fill="#ffe9b8" />
      ))}
      <Person x={86} shirt="#d8572a" />
      <Person x={112} shirt="#f5a524" k={0.78} />
      <Person x={176} shirt="#2f7d4f" k={0.82} />
      <Person x={204} shirt="#e8ebfa" />
    </g>
  ),
  friends: (
    <g>
      <path d="M60,130 V60 M224,130 V52" stroke="#6b4a2f" strokeWidth={8} />
      <circle cx={60} cy={46} r={30} fill="#2f7d4f" />
      <circle cx={224} cy={40} r={34} fill="#2f7d4f" />
      <circle cx={214} cy={32} r={16} fill="#4a9e69" />
      <circle cx={52} cy={40} r={14} fill="#4a9e69" />
      <Person x={94} shirt="#f5a524" />
      <Person x={118} shirt="#6fb7d6" k={0.82} />
      <Person x={142} shirt="#d8572a" k={0.9} />
      <Person x={166} shirt="#2b3990" k={0.8} />
      <Person x={190} shirt="#aab5ff" />
    </g>
  ),
};

export function GroupDrawing({ scene }: { scene: GroupScene }) {
  return (
    <svg className={s.groupArt} viewBox="0 0 280 150" aria-hidden="true">
      <ellipse cx={140} cy={132} rx={132} ry={12} fill="#2f7d4f" opacity={0.35} />
      {scenes[scene]}
    </svg>
  );
}

/** Twenty places: ten to start, ten more if you have them. */
export function HeadCount() {
  return (
    <svg className={s.headCount} viewBox="0 0 520 60" role="img" aria-label="A group is 10 to 20 people">
      {Array.from({ length: 20 }, (_, i) => {
        const k = i % 2 ? 0.8 : 1;
        return (
          <g key={i} className={i < 10 ? s.headCore : s.headExtra} transform={`translate(${13 + i * 26} 58) scale(${k})`}>
            <circle cy={-46} r={8} />
            <path d="M-10,0 V-22 Q-10,-34 0,-34 Q10,-34 10,-22 V0Z" />
          </g>
        );
      })}
    </svg>
  );
}
