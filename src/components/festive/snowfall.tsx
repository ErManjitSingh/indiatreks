import type { CSSProperties } from "react";

// Positions come from the index so server and client render the same flakes.
const flakes = Array.from({ length: 48 }, (_, i) => ({
  left: `${(i * 37.7) % 100}%`,
  size: `${2 + (i % 5)}px`,
  duration: `${9 + ((i * 7) % 11)}s`,
  delay: `-${(i * 13) % 19}s`,
  drift: `${((i % 7) - 3) * 14}px`,
  opacity: 0.45 + (i % 4) * 0.15,
}));

/** Falling snow plus a snowdrift along the bottom edge of a hero. */
export function Snowfall() {
  return (
    <div aria-hidden className="festive-snow">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={
            {
              left: f.left,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
              "--drift": f.drift,
            } as CSSProperties
          }
        />
      ))}
      <svg className="festive-drift" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d="M0 60V34C120 16 230 46 390 36S650 6 820 24s260 30 390 14 170-18 230-8v30Z" />
      </svg>
    </div>
  );
}
