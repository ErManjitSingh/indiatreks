import type { CSSProperties } from "react";

const bursts = [
  { x: "8%", y: "14%", size: 120, color: "#f2b84b", delay: "0s" },
  { x: "82%", y: "8%", size: 160, color: "#ff6b72", delay: "-1.1s" },
  { x: "66%", y: "36%", size: 90, color: "#7fd1ae", delay: "-2.3s" },
  { x: "24%", y: "40%", size: 76, color: "#9cc9ff", delay: "-1.7s" },
];

const rays = Array.from({ length: 14 }, (_, i) => (i * 360) / 14);

/** New Year fireworks. Place inside a positioned, dark section. */
export function Fireworks() {
  return (
    <div aria-hidden className="festive-fireworks">
      {bursts.map((b) => (
        <svg
          key={b.x}
          viewBox="-50 -50 100 100"
          style={
            { left: b.x, top: b.y, width: b.size, color: b.color, animationDelay: b.delay } as CSSProperties
          }
        >
          {rays.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M0-16V-34" />
              <circle cy="-42" r="2.4" />
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}
