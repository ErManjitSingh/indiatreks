"use client";

import { useEffect, useState } from "react";

import { festiveYear } from "@/config/season";

const events = [
  { name: "Christmas", at: Date.parse(`${festiveYear - 1}-12-25T00:00:00+05:30`), wish: "Merry Christmas!", tone: "bg-[#a81e2b]" },
  { name: `New Year ${festiveYear}`, at: Date.parse(`${festiveYear}-01-01T00:00:00+05:30`), wish: "Happy New Year!", tone: "bg-[#0f2244]" },
];

function parts(ms: number) {
  const s = Math.floor(ms / 1000);
  return [
    { unit: "days", value: Math.floor(s / 86400) },
    { unit: "hours", value: Math.floor(s / 3600) % 24 },
    { unit: "min", value: Math.floor(s / 60) % 60 },
    { unit: "sec", value: s % 60 },
  ];
}

export function FestiveCountdown() {
  // Empty on the server so the first client render matches it.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section aria-label="Countdown to Christmas and New Year" className="bg-[#f4f8fc] px-4 py-6">
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        {events.map((event) => {
          const left = now === null ? null : event.at - now;
          return (
            <div key={event.name} className={`festive-candy rounded-3xl p-1.5 ${event.tone}`}>
              <div className={`rounded-[1.15rem] px-4 py-4 text-center text-white ${event.tone}`}>
                {left !== null && left <= 0 ? (
                  <p className="font-heading text-2xl font-extrabold">{event.wish}</p>
                ) : (
                  <>
                    <p className="font-heading text-base font-bold">{event.name} begins in</p>
                    <dl className="mt-2 grid grid-cols-4 gap-2">
                      {parts(left ?? 0).map((p) => (
                        <div key={p.unit} className="rounded-xl bg-white/12 py-2">
                          <dd className="font-heading text-2xl font-extrabold text-[#f2b84b] tabular-nums md:text-3xl">
                            {left === null ? "--" : String(p.value).padStart(2, "0")}
                          </dd>
                          <dt className="text-[11px] text-white/80">{p.unit}</dt>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
