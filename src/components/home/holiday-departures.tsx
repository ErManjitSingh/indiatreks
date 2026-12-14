"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { DepartureCard } from "@/components/departures/departure-card";
import { Snowfall } from "@/components/festive/snowfall";
import { Container } from "@/components/ui/container";
import {
  holidayBatches,
  holidayTrips,
  leaveDate,
  shortDate,
} from "@/config/holiday-departures";
import { cn } from "@/lib/utils";

const states = ["All", "Himachal Pradesh", "Uttarakhand", "Rajasthan"] as const;

export function HolidayDepartures() {
  const [batchId, setBatchId] = useState<string>(holidayBatches[0].id);
  const [state, setState] = useState<(typeof states)[number]>("All");
  const batch = holidayBatches.find((b) => b.id === batchId) ?? holidayBatches[0];
  const trips = holidayTrips.filter((trip) => state === "All" || trip.state === state);

  const track = useRef<HTMLUListElement>(null);
  const [slider, setSlider] = useState({ start: true, end: false, size: 1, offset: 0 });

  /** Where the track is, for the arrows and the progress bar. */
  const measure = useCallback(() => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    setSlider({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      size: el.clientWidth / el.scrollWidth,
      offset: el.scrollLeft / el.scrollWidth,
    });
  }, []);

  // A new filter starts the slider from the first trip.
  useEffect(() => {
    track.current?.scrollTo({ left: 0, behavior: "instant" });
    measure();
  }, [state, measure]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const slide = (direction: 1 | -1) =>
    track.current?.scrollBy({ left: direction * (track.current.clientWidth + 24) });
  const arrow =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#f2b84b] text-[#0f2244] shadow-[0_10px_24px_rgba(0,0,0,0.45)] transition hover:bg-[#ffd27a] disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <section
      id="holiday-departures"
      aria-labelledby="holiday-departures-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#0f2244] pt-12 pb-20 text-white md:pt-20 md:pb-28"
    >
      <Snowfall />
      <Container className="relative z-[3]">
        <div className="flex flex-col items-center text-center">
          <h2
            id="holiday-departures-heading"
            className="font-heading text-3xl font-extrabold tracking-tight md:text-5xl"
          >
            Holiday fixed departures
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            Pick your celebration, then pick your trip. Every batch leaves Delhi together at
            night and wakes up closer to the mountains.
          </p>

          <div
            role="group"
            aria-label="Choose departure date"
            className="mt-7 inline-flex rounded-full border border-white/20 bg-white/10 p-1.5"
          >
            {holidayBatches.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={option.id === batch.id}
                onClick={() => setBatchId(option.id)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-bold transition md:px-7",
                  option.id === batch.id
                    ? "bg-[#f2b84b] text-[#0f2244]"
                    : "text-white hover:bg-white/10",
                )}
              >
                {option.label}, {shortDate(leaveDate(option.start))}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter by state"
            className="mt-4 flex flex-wrap justify-center gap-2"
          >
            {states.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === state}
                onClick={() => setState(option)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition",
                  option === state
                    ? "border-white bg-white text-[#0f2244]"
                    : "border-white/25 text-white/85 hover:bg-white/10",
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-10 md:mt-12">
          <ul
            ref={track}
            onScroll={measure}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-8 [scrollbar-width:none] motion-safe:scroll-smooth md:mx-0 md:gap-6 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {trips.map((trip) => (
              <li
                key={trip.slug}
                className="w-[84%] shrink-0 snap-center md:w-[calc((100%-1.5rem)/2)] md:snap-start lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]"
              >
                <DepartureCard trip={trip} batch={batch} />
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-label="Previous trips"
            disabled={slider.start}
            onClick={() => slide(-1)}
            className={cn(arrow, "-left-3 xl:-left-6")}
          >
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next trips"
            disabled={slider.end}
            onClick={() => slide(1)}
            className={cn(arrow, "-right-3 xl:-right-6")}
          >
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>
        </div>

        {slider.size < 1 ? (
          <div aria-hidden className="mx-auto h-1.5 w-40 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#f2b84b] transition-[margin]"
              style={{ width: `${slider.size * 100}%`, marginLeft: `${slider.offset * 100}%` }}
            />
          </div>
        ) : null}

        <p className="mt-6 text-center text-xs text-white/65">
          Our team confirms seats and the final price. Terms apply.
        </p>
      </Container>
    </section>
  );
}
