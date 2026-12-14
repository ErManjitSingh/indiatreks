"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useBatch } from "@/components/departures/batch-context";
import { WhatsAppIcon } from "@/components/common/whatsapp-icon";
import {
  bookingShare,
  holidayBatches,
  leaveDate,
  roomTypes,
  shortDate,
  type HolidayTrip,
  type RoomType,
} from "@/config/holiday-departures";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils";

const stepper =
  "flex h-9 w-9 items-center justify-center rounded-full border border-[#d5dee8] disabled:opacity-35";

export function PriceCard({ trip }: { trip: HolidayTrip }) {
  const { batch, setBatchId } = useBatch();
  const [room, setRoom] = useState<RoomType>("quad");
  const [people, setPeople] = useState(2);

  const open = !trip.opensIn;
  const total = trip.prices[room] * people;
  const href = `/departures/${trip.slug}/book${open ? `?batch=${batch.id}&room=${room}&people=${people}` : ""}`;
  const message = open
    ? `Hi! I want to know about ${trip.name}, ${batch.label} departure (leaving Delhi on the night of ${shortDate(leaveDate(batch.start))}), ${people} people, ${room} sharing.`
    : `Hi! Please tell me when bookings open for ${trip.name}.`;

  return (
    <div id="price" className="scroll-mt-32 overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_-24px_rgba(15,34,68,0.45)]">
      <div className="bg-[#0f2244] px-5 py-4 text-white">
        <p className="text-xs text-white/75">Starting from, per person</p>
        <p className="font-heading text-3xl font-extrabold text-[#f2b84b]">
          {formatCurrency(trip.prices.quad)}
        </p>
      </div>

      <div className="space-y-5 p-5">
        {open ? (
          <fieldset>
            <legend className="text-sm font-bold text-[#14201a]">Leave Delhi, at night</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {holidayBatches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={batch.id === b.id}
                  onClick={() => setBatchId(b.id)}
                  className={cn(
                    "rounded-xl border px-2 py-2.5 text-center text-sm transition",
                    batch.id === b.id
                      ? "border-[#a81e2b] bg-[#fdecef] text-[#86141f]"
                      : "border-[#d5dee8] text-[#333]",
                  )}
                >
                  <span className="block font-bold">{shortDate(leaveDate(b.start))}</span>
                  <span className="block text-xs">{b.label}</span>
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        <fieldset>
          <legend className="text-sm font-bold text-[#14201a]">Room sharing</legend>
          <div className="mt-2 space-y-2">
            {roomTypes.map((r) => (
              <label
                key={r.id}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#a81e2b]",
                  room === r.id ? "border-[#14452f] bg-[#eef6f1]" : "border-[#d5dee8]",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="room"
                    checked={room === r.id}
                    onChange={() => setRoom(r.id)}
                    className="accent-[#14452f]"
                  />
                  {r.label}
                </span>
                <span className="font-bold">{formatCurrency(trip.prices[r.id])}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {open ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#14201a]">Travellers</span>
              <span className="flex items-center gap-3">
                <button
                  type="button"
                  className={stepper}
                  aria-label="Remove a traveller"
                  disabled={people <= 1}
                  onClick={() => setPeople((n) => n - 1)}
                >
                  <Minus className="h-4 w-4" aria-hidden />
                </button>
                <span className="w-6 text-center font-bold" aria-live="polite">
                  {people}
                </span>
                <button
                  type="button"
                  className={stepper}
                  aria-label="Add a traveller"
                  disabled={people >= 20}
                  onClick={() => setPeople((n) => n + 1)}
                >
                  <Plus className="h-4 w-4" aria-hidden />
                </button>
              </span>
            </div>

            <dl className="border-t border-dashed border-[#c3cfdd] pt-4">
              <div className="flex items-baseline justify-between">
                <dt className="text-sm">Total</dt>
                <dd className="font-heading text-2xl font-extrabold text-[#14201a]">
                  {formatCurrency(total)}
                </dd>
              </div>
              <div className="mt-1 flex justify-between text-sm text-[#56655a]">
                <dt>Booking amount (30%)</dt>
                <dd>{formatCurrency(Math.round(total * bookingShare))}</dd>
              </div>
            </dl>
          </>
        ) : null}

        <div className="flex gap-2">
          <Link
            href={href}
            className="flex-1 rounded-xl bg-[#a81e2b] px-4 py-3.5 text-center text-sm font-bold !text-white transition hover:bg-[#86141f]"
          >
            {open ? "Proceed to booking" : "Tell me when it opens"}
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
        <p className="text-xs text-[#56655a]">
          Our team confirms seats and the final price.
          {trip.opensIn ? ` Bookings open ${trip.opensIn}.` : ""} Terms apply.
        </p>
      </div>
    </div>
  );
}
