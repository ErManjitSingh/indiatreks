import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BookingForm, InterestForm } from "@/components/departures/booking-form";
import { TripHero } from "@/components/departures/trip-hero";
import { Container } from "@/components/ui/container";
import { getHolidayTrip } from "@/config/holiday-departures";

export const metadata: Metadata = { title: "Book your trip", robots: { index: false } };

export default async function BookDeparturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const trip = getHolidayTrip((await params).slug);
  if (!trip) notFound();

  return (
    <div className="pb-10">
      <TripHero trip={trip} />
      <Container className="max-w-4xl pt-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-extrabold">
            {trip.opensIn ? "Get notified" : "Book your trip"}
          </h2>
          <Link href={`/departures/${trip.slug}`} className="text-sm font-semibold underline">
            Back to details
          </Link>
        </div>
        {trip.opensIn ? (
          <InterestForm trip={trip} />
        ) : (
          <Suspense>
            <BookingForm trip={trip} />
          </Suspense>
        )}
      </Container>
    </div>
  );
}
