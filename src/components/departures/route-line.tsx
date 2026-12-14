import styles from "./route-line.module.css";

/** The trip as a road: pickup city, each stop, and back. */
export function RouteLine({ city, stops }: { city: string; stops: string[] }) {
  const points = [city, ...stops, city];

  return (
    <div className="mt-7 overflow-x-auto pb-1" role="group" aria-label="Trip route">
      <ol className="relative flex min-w-max md:min-w-0">
        <li aria-hidden className={styles.road} />
        {points.map((point, i) => {
          const end = i === 0 || i === points.length - 1;
          return (
            <li key={`${point}-${i}`} className="relative flex min-w-[4.25rem] flex-1 flex-col items-center">
              <span
                aria-hidden
                className={`h-3.5 w-3.5 rounded-full border-2 border-[#f2b84b] ${end ? "bg-[#f2b84b]" : "bg-[#0f2244]"}`}
              />
              <span className="mt-2 px-1 text-center text-xs font-semibold text-white md:text-sm">
                {point}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
