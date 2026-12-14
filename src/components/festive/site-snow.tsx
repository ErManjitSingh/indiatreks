import type { CSSProperties } from "react";

/** Light snow over the whole page. It never blocks clicks. */
export function SiteSnow() {
  return (
    <div aria-hidden className="festive-site-snow">
      {Array.from({ length: 26 }, (_, i) => (
        <span
          key={i}
          style={
            {
              left: `${(i * 39.3) % 100}%`,
              fontSize: `${9 + (i % 4) * 3}px`,
              animationDuration: `${14 + ((i * 7) % 12)}s`,
              animationDelay: `-${(i * 11) % 23}s`,
              "--drift": `${((i % 5) - 2) * 30}px`,
            } as CSSProperties
          }
        >
          ❄
        </span>
      ))}
    </div>
  );
}
