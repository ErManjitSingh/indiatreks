import { Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { BatchProvider } from "@/components/departures/batch-context";
import { Itinerary } from "@/components/departures/itinerary";
import { PriceCard } from "@/components/departures/price-card";
import { RouteLine } from "@/components/departures/route-line";
import { TripHero } from "@/components/departures/trip-hero";
import { Container } from "@/components/ui/container";
import {
  exclusions,
  holidayTrips,
  inclusions,
  pickupCity,
  type HolidayTrip,
} from "@/config/holiday-departures";
import { formatCurrency } from "@/utils";

const heading = "font-heading text-2xl font-extrabold tracking-tight text-[#0f2244]";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "included", label: "What's included" },
  { id: "price", label: "Price" },
];

export function TripDetail({ trip, batch }: { trip: HolidayTrip; batch?: string }) {
  const similar = holidayTrips
    .filter((t) => t.slug !== trip.slug)
    .sort((a, b) => Number(b.state === trip.state) - Number(a.state === trip.state))
    .filter((t) => Boolean(t.opensIn) === Boolean(trip.opensIn))
    .slice(0, 3);

  return (
    <BatchProvider initial={batch}>
      <article className="bg-[#f4f8fc] pb-14">
        <TripHero trip={trip}>
          <p className="mt-4 text-sm font-semibold text-[#f2b84b]">
            {trip.nights} nights, {trip.days} days in {trip.state}. Pickup and drop at {pickupCity}.
          </p>
          <RouteLine city={pickupCity} stops={trip.route} />
        </TripHero>

        <nav
          aria-label="On this page"
          className="sticky top-14 z-20 border-b border-[#dde6f0] bg-white md:top-16 lg:top-[4.25rem]"
        >
          <Container className="flex gap-6 overflow-x-auto text-sm font-semibold whitespace-nowrap">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="border-b-2 border-transparent py-3 text-[#333] hover:border-[#a81e2b] hover:text-[#a81e2b]"
              >
                {s.label}
              </a>
            ))}
          </Container>
        </nav>

        <Container className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="min-w-0 space-y-12">
            <section id="overview" className="scroll-mt-32">
              <h2 className={heading}>What you will do</h2>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {trip.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-[#dde6f0] py-3 text-sm font-semibold text-[#14201a]"
                  >
                    <span aria-hidden className="h-2 w-2 shrink-0 rotate-45 bg-[#a81e2b]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <Itinerary days={trip.itinerary} dated={!trip.opensIn} />

            <section id="included" className="scroll-mt-32">
              <h2 className={heading}>What&apos;s included</h2>
              <div className="mt-5 grid overflow-hidden rounded-3xl ring-1 ring-[#dde6f0] md:grid-cols-2">
                <div className="bg-[#eef6f1] p-5 md:p-6">
                  <h3 className="font-heading font-bold text-[#14452f]">In your package</h3>
                  <ul className="mt-3 space-y-2.5">
                    {inclusions.map((item) => (
                      <li key={item} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#14452f]" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#fdf0f1] p-5 md:p-6">
                  <h3 className="font-heading font-bold text-[#86141f]">You pay separately</h3>
                  <ul className="mt-3 space-y-2.5">
                    {exclusions.map((item) => (
                      <li key={item} className="flex gap-2 text-sm">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-[#a81e2b]" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-32">
            <PriceCard trip={trip} />
          </aside>
        </Container>

        <Container className="pt-14">
          <h2 className={heading}>Other trips you may like</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {similar.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/departures/${t.slug}`}
                  className="group relative block h-52 overflow-hidden rounded-3xl bg-[#0f2244]"
                >
                  <Image
                    src={t.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(15,34,68,0.92))]" />
                  <span className="absolute inset-x-4 bottom-4 !text-white">
                    <span className="block font-heading text-lg font-extrabold">{t.name}</span>
                    <span className="block text-sm text-white/85">
                      {t.nights}N/{t.days}D from {formatCurrency(t.prices.quad)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </article>
    </BatchProvider>
  );
}
