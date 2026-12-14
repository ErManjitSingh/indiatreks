"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { useBatch } from "@/components/departures/batch-context";
import { addDays, shortDate, type ItineraryDay } from "@/config/holiday-departures";

export function Itinerary({ days, dated }: { days: ItineraryDay[]; dated: boolean }) {
  const { batch } = useBatch();
  const [openDays, setOpenDays] = useState<number[]>([days[0].day]);
  const all = openDays.length === days.length;

  return (
    <section id="itinerary" className="scroll-mt-32">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0f2244]">
          Day by day
        </h2>
        <button
          type="button"
          onClick={() => setOpenDays(all ? [] : days.map((d) => d.day))}
          className="text-sm font-semibold text-[#a81e2b] underline underline-offset-4"
        >
          {all ? "Close all days" : "Open all days"}
        </button>
      </div>

      <ol className="mt-5">
        {days.map((item, index) => {
          const open = openDays.includes(item.day);
          // Day 1 is the batch start date, so day 0 is the night before.
          const [date, month] = dated
            ? shortDate(addDays(batch.start, item.day - 1)).split(" ")
            : ["Day", String(item.day)];
          return (
            <li key={item.day} className="relative flex gap-4 pb-3">
              {index < days.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute top-14 bottom-0 left-7 border-l-2 border-dashed border-[#c9a15a]"
                />
              ) : null}
              <span
                aria-hidden
                className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl transition ${
                  open ? "bg-[#a81e2b] text-white" : "bg-white text-[#0f2244] ring-1 ring-[#dde6f0]"
                }`}
              >
                <span className="font-heading text-xl leading-tight font-extrabold">
                  {dated ? date : item.day}
                </span>
                <span className="text-[0.65rem] leading-none">{dated ? month : date}</span>
              </span>

              <div className="min-w-0 flex-1 rounded-2xl bg-white ring-1 ring-[#dde6f0]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`day-${item.day}`}
                    onClick={() =>
                      setOpenDays((current) =>
                        open ? current.filter((d) => d !== item.day) : [...current, item.day],
                      )
                    }
                    className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left font-heading text-base font-bold text-[#14201a]"
                  >
                    <span>
                      <span className="sr-only">{dated ? `${date} ${month}: ` : `Day ${item.day}: `}</span>
                      {item.title}
                    </span>
                    <ChevronDown
                      aria-hidden
                      className={`h-5 w-5 shrink-0 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div id={`day-${item.day}`} hidden={!open} className="px-4 pb-4">
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#45544a]">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {item.meals ? (
                    <p className="mt-3 inline-block rounded-full bg-[#eef6f1] px-3 py-1 text-xs font-semibold text-[#14452f]">
                      Meals: {item.meals}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
