import { ArrowRight, BusFront, PartyPopper, TreePine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/common/whatsapp-icon";
import {
  leaveDate,
  pickupCity,
  shortDate,
  type HolidayTrip,
} from "@/config/holiday-departures";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils";

interface DepartureCardProps {
  trip: HolidayTrip;
  batch: { id: string; label: string; start: string };
}

const weekday = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "long",
    timeZone: "UTC",
  });

/** A departure drawn as a bus ticket: the trip on top, the night you leave on the stub. */
export function DepartureCard({ trip, batch }: DepartureCardProps) {
  const open = !trip.opensIn;
  const leaveIso = leaveDate(batch.start);
  const leaves = shortDate(leaveIso);
  const href = `/departures/${trip.slug}${open ? `?batch=${batch.id}` : ""}`;
  const message = open
    ? `Hi! I want to know about ${trip.name} (${batch.label} departure, leaving Delhi on the night of ${leaves}).`
    : `Hi! Please tell me when bookings open for ${trip.name}.`;
  const BatchIcon = batch.id === "christmas" ? TreePine : PartyPopper;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white text-[#14201a] shadow-[0_28px_50px_-18px_rgba(0,0,0,0.65)]">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-[5/4] overflow-hidden"
      >
        <Image
          src={trip.image}
          alt=""
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 320px"
          className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#081633] via-[#081633]/55 via-35% to-transparent to-75%" />
        <span className="absolute top-3 right-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0f2244] shadow-md">
          {trip.nights} nights, {trip.days} days
        </span>
        <span className="absolute inset-x-0 bottom-0 block p-4">
          <span className="block text-xs font-semibold text-[#f7d38a]">{trip.state}</span>
          <span className="font-heading mt-1 block text-[1.35rem] leading-tight font-extrabold tracking-tight text-balance text-white">
            {trip.name}
          </span>
        </span>
      </Link>
      <h3 className="sr-only">{trip.name}</h3>

      <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">
        <p className="line-clamp-2 min-h-[2.6rem] text-[13px] leading-relaxed text-[#4d5b52]">
          {trip.line}
        </p>
        <ol
          aria-label="Route"
          className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-semibold text-[#14452f]"
        >
          <li className="flex items-center gap-1.5">
            <BusFront className="h-3.5 w-3.5" aria-hidden />
            {pickupCity}
          </li>
          {trip.route.map((stop) => (
            <li key={stop} className="flex items-center gap-1.5">
              <ArrowRight className="h-3 w-3 text-[#c99a2e]" aria-hidden />
              {stop}
            </li>
          ))}
        </ol>
      </div>

      {/* Tear line: the two notches take the colour of the section behind */}
      <div aria-hidden className="relative h-6 bg-[linear-gradient(180deg,#fff_50%,#fff6e3_50%)]">
        <span className="absolute top-0 -left-3 h-6 w-6 rounded-full bg-[#0f2244]" />
        <span className="absolute top-0 -right-3 h-6 w-6 rounded-full bg-[#0f2244]" />
        <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-[#d8c08a]" />
      </div>

      <div className="bg-[#fff6e3] px-4 pt-1 pb-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="flex items-center gap-1 text-[11px] font-semibold text-[#6b5a34]">
              <BatchIcon className="h-3.5 w-3.5" aria-hidden />
              {open ? `${batch.label} bus` : "Bookings open"}
            </p>
            <p
              className={cn(
                "font-heading mt-0.5 text-2xl leading-none font-extrabold",
                open ? "text-[#14452f]" : "text-[#0f2244]",
              )}
            >
              {open ? leaves : trip.opensIn?.split(" ")[0]}
            </p>
            <p className="mt-1 text-[11px] text-[#6b5a34]">
              {open ? `${weekday(leaveIso)} night` : trip.opensIn?.split(" ")[1]}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold text-[#6b5a34]">From</p>
            <p className="font-heading mt-0.5 text-2xl leading-none font-extrabold text-[#a81e2b]">
              {formatCurrency(trip.prices.quad)}
            </p>
            <p className="mt-1 text-[11px] text-[#6b5a34]">per person, quad</p>
          </div>
        </div>

        <div className="mt-3.5 flex gap-2">
          <Link
            href={href}
            aria-label={`View details of ${trip.name}`}
            className="flex flex-1 items-center justify-center rounded-xl bg-[#a81e2b] px-4 py-3 text-sm font-bold !text-white transition hover:bg-[#86141f]"
          >
            View details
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
    </article>
  );
}
