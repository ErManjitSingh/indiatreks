"use client";

import { ArrowRight, Clock3, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/common/whatsapp-icon";
import { Snowfall } from "@/components/festive/snowfall";
import { Container } from "@/components/ui/container";
import {
  holidayBatches,
  holidayTrips,
  leaveDate,
  shortDate,
} from "@/config/holiday-departures";
import { festiveYear } from "@/config/season";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils";

const states = ["All", "Himachal Pradesh", "Uttarakhand", "Rajasthan"] as const;

export function HolidayDepartures() {
  const [batchId, setBatchId] = useState<string>(holidayBatches[0].id);
  const [state, setState] = useState<(typeof states)[number]>("All");
  const batch = holidayBatches.find((b) => b.id === batchId) ?? holidayBatches[0];
  const trips = holidayTrips.filter((trip) => state === "All" || trip.state === state);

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

        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3 xl:grid-cols-4">
          {trips.map((trip) => {
            const leaves = shortDate(leaveDate(batch.start));
            const open = !trip.opensIn;
            const message = open
              ? `Hi! I want to know about ${trip.name} (${batch.label} departure, leaving Delhi on the night of ${leaves}).`
              : `Hi! Please tell me when bookings open for ${trip.name}.`;
            return (
              <li
                key={trip.slug}
                className="flex w-[82%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl bg-white text-[#14201a] shadow-[0_24px_48px_rgba(2,8,23,0.45)] md:w-auto"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={trip.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 320px"
                    className="object-cover"
                  />
                  {/* Date tag hanging from the top edge like a tree ornament */}
                  <div className="absolute top-0 left-4 flex flex-col items-center">
                    <span aria-hidden className="h-4 w-px bg-[#f2b84b]" />
                    <span
                      className={cn(
                        "flex h-[4.25rem] w-[4.25rem] flex-col items-center justify-center rounded-full border-2 leading-none shadow-lg",
                        open
                          ? "border-[#f2b84b] bg-[#a81e2b] text-white"
                          : "border-white bg-[#f2b84b] text-[#0f2244]",
                      )}
                    >
                      <span className="font-heading text-xl font-extrabold">
                        {open ? leaves.split(" ")[0] : festiveYear}
                      </span>
                      <span className="mt-1 text-[11px] font-semibold">
                        {open ? leaves.split(" ")[1] : "Season"}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-heading text-lg leading-snug font-extrabold tracking-tight">
                    {trip.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#56655a]">{trip.line}</p>

                  <ul className="mt-3 space-y-1.5 text-xs font-semibold text-[#14452f]">
                    <li className="flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden />
                      {trip.nights}N/{trip.days}D, {open ? `leaves Delhi ${leaves} night` : `opens ${trip.opensIn}`}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {trip.state}
                    </li>
                  </ul>

                  <div className="mt-auto pt-4">
                    <p className="text-[11px] text-[#56655a]">Starting from</p>
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-heading text-2xl font-extrabold text-[#a81e2b]">
                        {formatCurrency(trip.prices.quad)}
                      </span>
                      <span className="text-[11px] text-[#56655a]">per person, quad sharing</span>
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Link
                        href={`/departures/${trip.slug}${open ? `?batch=${batch.id}` : ""}`}
                        aria-label={`View details of ${trip.name}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#a81e2b] px-4 py-3 text-sm font-bold !text-white transition hover:bg-[#86141f]"
                      >
                        View details
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${trip.name} on WhatsApp`}
                        className="flex w-12 shrink-0 items-center justify-center rounded-xl bg-[#25d366] text-white transition hover:bg-[#1da851]"
                      >
                        <WhatsAppIcon className="h-6 w-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-center text-xs text-white/65">
          Our team confirms seats and the final price. Terms apply.
        </p>
      </Container>
    </section>
  );
}
