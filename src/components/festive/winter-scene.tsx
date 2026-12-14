import { Fireworks } from "@/components/festive/fireworks";
import { festiveYear } from "@/config/season";

function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-12" width="8" height="12" fill="#5b3a29" />
      <path d="M0-92 22-58H10l20 28H16l20 20h-72l20-20h-14l20-28h-12Z" fill="#14452f" />
      <path d="M0-92 13-72l-8-3-5 6-6-5-7 3Z" fill="#fff" />
    </g>
  );
}

function Gift({ x, w, h, box, ribbon }: { x: number; w: number; h: number; box: string; ribbon: string }) {
  return (
    <g transform={`translate(${x} ${300 - h})`}>
      <rect width={w} height={h} rx="3" fill={box} />
      <rect x={w / 2 - 4} width="8" height={h} fill={ribbon} />
      <path d={`M${w / 2} 0c-6-14-22-9-10 0Zm0 0c6-14 22-9 10 0Z`} fill={ribbon} />
    </g>
  );
}

const baubles = [
  [720, 112, "#f2b84b"], [704, 148, "#e5484d"], [738, 156, "#9cc9ff"], [692, 188, "#f2b84b"],
  [724, 196, "#e5484d"], [752, 200, "#fff"], [678, 232, "#9cc9ff"], [708, 240, "#f2b84b"],
  [744, 236, "#e5484d"], [766, 246, "#f2b84b"],
] as const;

/** Christmas on the ground, New Year in the sky. Closes every page. */
export function WinterScene() {
  return (
    <section aria-label={`Merry Christmas and Happy New Year ${festiveYear}`} className="festive-scene">
      <Fireworks />

      <svg aria-hidden viewBox="0 0 230 70" className="festive-sleigh">
        <path d="M70 40C105 34 120 38 150 34" stroke="#f2b84b" fill="none" />
        <g>
          <path d="M8 30h16l6 14h34l4-20c10 14 6 30-12 30H24C12 54 8 44 8 30Z" fill="#c9202f" />
          <path d="M6 62h58c10 0 14-6 12-12" stroke="#f2b84b" strokeWidth="3" fill="none" />
          <path d="M26 54v8m28-8v8" stroke="#f2b84b" strokeWidth="3" />
          <circle cx="42" cy="34" r="12" fill="#c9202f" />
          <circle cx="45" cy="20" r="8" fill="#f4c7a1" />
          <path d="M37 22c3 14 14 14 17 0-6 4-11 4-17 0Z" fill="#fff" />
          <path d="M36 16c2-12 16-14 18 0l8 2-8-1Z" fill="#c9202f" />
          <circle cx="63" cy="18" r="3" fill="#fff" />
          <circle cx="16" cy="24" r="12" fill="#14452f" />
        </g>
        {[96, 160].map((x) => (
          <g key={x} transform={`translate(${x} 18)`}>
            <ellipse cx="22" cy="20" rx="20" ry="10" fill="#9a6a45" />
            <path d="M36 16 46 4" stroke="#9a6a45" strokeWidth="7" />
            <ellipse cx="50" cy="4" rx="9" ry="6" fill="#9a6a45" />
            <circle cx="59" cy="5" r="2.6" fill="#e5484d" />
            <path d="M47-1 44-12m1 5-7-3M51-1l4-11m-2 5 7-2" stroke="#e8d3b4" strokeWidth="2" fill="none" />
            <path d="M10 27 2 42m16-14-3 16m17-17 8 14m-2-17 14 9" stroke="#7d5233" strokeWidth="3.5" />
          </g>
        ))}
      </svg>

      <p className="festive-scene-wish font-brush">
        <span>Merry Christmas</span>
        <span>and Happy New Year {festiveYear}</span>
      </p>

      <svg aria-hidden viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" className="festive-ground">
        <path d="M0 250c180-50 330-6 520-18s300-60 480-22 300 30 440-10v120H0Z" fill="#cfe0f2" />
        {[[70, 262, 1], [150, 270, 0.7], [330, 262, 1.15], [430, 272, 0.75], [1010, 248, 1.1], [1100, 266, 0.7], [1290, 254, 1.2], [1370, 268, 0.8]].map(
          ([x, y, s]) => (
            <Pine key={x} x={x} y={y} s={s} />
          ),
        )}
        <path d="M0 290c200-30 420 6 640-8s420-22 800 2v36H0Z" fill="#f4f8fc" />

        {/* The decorated tree */}
        <rect x="712" y="270" width="24" height="30" fill="#5b3a29" />
        <path d="M724 72l50 70h-22l48 62h-26l52 68H622l52-68h-26l48-62h-22Z" fill="#1d6b47" />
        <path d="M690 140q34 22 76 4M668 202q56 30 120-2M646 262q80 36 158-4" stroke="#f2b84b" strokeWidth="4" fill="none" />
        {baubles.map(([cx, cy, fill]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill={fill} className="festive-bauble" />
        ))}
        <path d="m724 40 9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2Z" fill="#f2b84b" />

        <Gift x={624} w={46} h={38} box="#c9202f" ribbon="#f2b84b" />
        <Gift x={668} w={34} h={26} box="#2f6fd0" ribbon="#fff" />
        <Gift x={772} w={40} h={48} box="#f2b84b" ribbon="#c9202f" />
        <Gift x={808} w={52} h={30} box="#14452f" ribbon="#e5484d" />

        {/* Snowman */}
        <g transform="translate(565 300)">
          <circle cy="-28" r="30" fill="#fff" stroke="#cfd9e6" />
          <circle cy="-72" r="20" fill="#fff" stroke="#cfd9e6" />
          <path d="M-20-57q20 9 40 0l2 9q-22 10-44 0Z" fill="#c9202f" />
          <path d="M-18-88h36v-5h-7v-20h-22v20h-7Z" fill="#14201a" />
          <path d="M-7-77h.1M7-77h.1M0-38h.1M0-24h.1" stroke="#14201a" strokeWidth="6" strokeLinecap="round" />
          <path d="m0-72 18 4-18 3Z" fill="#f08a2b" />
          <path d="M-26-40-50-58m76 18 24-18" stroke="#5b3a29" strokeWidth="3.5" />
        </g>
      </svg>
    </section>
  );
}
