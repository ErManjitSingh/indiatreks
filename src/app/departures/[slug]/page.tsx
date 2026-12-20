import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TripDetail } from "@/components/departures/trip-detail";
import { getHolidayTrip, holidayTrips, pickupCity } from "@/config/holiday-departures";
import { createMetadata } from "@/lib/seo/metadata";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ batch?: string }>;
};

// Only the listed trips exist; any other address is a real 404
export const dynamicParams = false;

export function generateStaticParams() {
  return holidayTrips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = getHolidayTrip((await params).slug);
  if (!trip) return {};
  return createMetadata({
    title: `${trip.name} | Holiday departure`,
    description: `${trip.line} ${trip.nights} nights, ${trip.days} days from ${pickupCity}.`,
    // One address per trip: the ?batch= variants all point here
    canonical: `/departures/${trip.slug}`,
    ogImage: trip.image,
  });
}

export default async function DeparturePage({ params, searchParams }: Props) {
  const trip = getHolidayTrip((await params).slug);
  if (!trip) notFound();
  return <TripDetail trip={trip} batch={(await searchParams).batch} />;
}
