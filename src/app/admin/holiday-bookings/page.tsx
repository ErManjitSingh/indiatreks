"use client";

import { useEffect, useState } from "react";

import { leaveDate } from "@/config/holiday-departures";
import { apiGet, getApiClient } from "@/lib/api/client";

type Booking = {
  _id: string;
  reference: string;
  tripName: string;
  startDate: string;
  roomType: string;
  mobile: string;
  email: string;
  totalInr: number;
  advanceInr: number;
  createdAt: string;
  travellers: Array<{ name: string; idType: string; file?: string }>;
  paymentFile?: string;
};

export default function HolidayBookingsPage() {
  const [items, setItems] = useState<Booking[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiGet<Booking[]>("/holiday-bookings")
      .then((res) => setItems(res.data ?? []))
      .catch(() => setError("Could not load bookings. Log in again and retry."));
  }, []);

  // Files are private: fetch with the admin token, then open the downloaded copy.
  async function open(id: string, file: string) {
    const res = await getApiClient().get(`/holiday-bookings/${id}/files/${file}`, {
      responseType: "blob",
    });
    const url = URL.createObjectURL(res.data as Blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    link.click();
    URL.revokeObjectURL(url);
  }

  const fileButton = (id: string, file: string | undefined, text: string) =>
    file ? (
      <button type="button" className="font-semibold underline" onClick={() => open(id, file)}>
        {text}
      </button>
    ) : null;

  return (
    <div className="space-y-4">
      <h1 className="font-heading text-2xl font-bold">Holiday bookings</h1>
      {error ? <p role="alert">{error}</p> : null}
      {!items && !error ? <p>Loading bookings...</p> : null}
      {items && !items.length ? <p>No holiday bookings yet.</p> : null}
      {items?.map((b) => (
        <article key={b._id} className="rounded-2xl border border-border bg-white p-4 text-sm">
          <p className="font-bold">
            {b.tripName}, starts {b.startDate}, leaves Delhi {leaveDate(b.startDate)} night (
            {b.reference})
          </p>
          <p className="mt-1">
            {b.mobile}, {b.email}. {b.roomType} sharing, total ₹{b.totalInr}, booking amount ₹
            {b.advanceInr}. {fileButton(b._id, b.paymentFile, "Payment screenshot")}
          </p>
          <ul className="mt-2 space-y-1">
            {b.travellers.map((t, i) => (
              <li key={i}>
                {t.name}, {t.idType} {fileButton(b._id, t.file, "Download ID")}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
