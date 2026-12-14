import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TripDetail } from "@/components/departures/trip-detail";
import { getHolidayTrip, holidayTrips } from "@/config/holiday-departures";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ batch?: string }>;
};

export function generateStaticParams() {
  return holidayTrips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = getHolidayTrip((await params).slug);
  return trip ? { title: `${trip.name} | Holiday departure`, description: trip.line } : {};
}

export default async function DeparturePage({ params, searchParams }: Props) {
  const trip = getHolidayTrip((await params).slug);
  if (!trip) notFound();
  return <TripDetail trip={trip} batch={(await searchParams).batch} />;
}
