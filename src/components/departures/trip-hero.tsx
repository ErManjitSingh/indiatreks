import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import type { HolidayTrip } from "@/config/holiday-departures";

export function TripHero({ trip, children }: { trip: HolidayTrip; children?: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden bg-[#0f2244] text-white">
      <Image src={trip.image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,34,68,0.35),rgba(15,34,68,0.92))]" />
      <Container className="relative flex min-h-[18rem] flex-col justify-end py-8 md:min-h-[26rem] md:py-10">
        <h1 className="max-w-3xl font-heading text-3xl font-extrabold tracking-tight md:text-5xl">
          {trip.name}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
          {trip.line}
        </p>
        {children}
      </Container>
    </header>
  );
}
