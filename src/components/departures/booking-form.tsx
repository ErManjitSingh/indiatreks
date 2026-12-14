"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";

import {
  bookingShare,
  departureDateOptions,
  holidayBatches,
  leaveDate,
  roomTypes,
  shortDate,
  type HolidayTrip,
  type RoomType,
} from "@/config/holiday-departures";
import { getApiClient } from "@/lib/api/client";
import { formatCurrency } from "@/utils";

const UPI_ID = process.env.NEXT_PUBLIC_UPI_ID || "";
const MAX_TRAVELLERS = 20;
const MAX_FILE = 4 * 1024 * 1024;
const MAX_TOTAL = 9 * 1024 * 1024;

const field =
  "mt-1 w-full rounded-xl border border-[#d5dee8] bg-white px-3.5 py-3 text-sm text-[#14201a]";
const card = "rounded-2xl border border-[#dde6f0] bg-white p-5 md:p-6";

/** Shrinks photos before upload; PDFs are sent as they are. */
async function reduce(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.8));
  return blob && blob.size < file.size
    ? new File([blob], "photo.jpg", { type: "image/jpeg" })
    : file;
}

const label = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function BookingForm({ trip }: { trip: HolidayTrip }) {
  const params = useSearchParams();
  const batch = params.get("batch");
  const dates = useMemo(() => departureDateOptions(), []);
  const preset = holidayBatches.find((b) => b.id === batch)?.start ?? "";
  const [date, setDate] = useState(dates.includes(preset) ? preset : "");
  const [count, setCount] = useState(() =>
    Math.min(MAX_TRAVELLERS, Math.max(1, Math.floor(Number(params.get("people"))) || 1)),
  );
  const [room, setRoom] = useState<RoomType>(
    () => roomTypes.find((r) => r.id === params.get("room"))?.id ?? "quad",
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const total = trip.prices[room] * count;
  const advance = Math.round(total * bookingShare);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const form = new FormData(event.currentTarget);
      const text = (name: string) => String(form.get(name) ?? "").trim();
      const travellers = Array.from({ length: count }, (_, i) => ({
        name: text(`name_${i}`),
        idType: text(`idType_${i}`),
      }));

      const body = new FormData();
      body.append(
        "data",
        JSON.stringify({
          tripSlug: trip.slug,
          tripName: trip.name,
          startDate: date,
          roomType: room,
          mobile: text("mobile"),
          email: text("email"),
          travellers,
          totalInr: total,
          advanceInr: advance,
        }),
      );

      let size = 0;
      const attach = async (name: string, key: string) => {
        const file = form.get(name);
        if (!(file instanceof File) || !file.size) return;
        const small = await reduce(file);
        if (small.size > MAX_FILE) throw new Error(`${file.name} is larger than 4 MB.`);
        size += small.size;
        body.append(key, small);
      };
      for (let i = 0; i < count; i++) await attach(`idFile_${i}`, `id_${i}`);
      await attach("paymentFile", "payment");
      if (size > MAX_TOTAL) {
        throw new Error("Files are over 9 MB together. Use smaller photos or book in two parts.");
      }

      const res = await getApiClient().post<{ data: { reference: string } }>(
        "/holiday-bookings",
        body,
        { headers: { "Content-Type": "multipart/form-data" }, timeout: 120000 },
      );
      setReference(res.data.data.reference);
    } catch (cause) {
      const api = cause as { response?: { data?: { message?: string } }; message?: string };
      setError(api.response?.data?.message || api.message || "Booking was not sent. Try again.");
    } finally {
      setBusy(false);
    }
  }

  if (reference) {
    return (
      <div className={card} role="status">
        <h2 className="font-heading text-xl font-extrabold">Booking request sent</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#56655a]">
          Your reference is <strong>{reference}</strong>. Our team will check your details
          {UPI_ID ? " and payment" : ""}, then send confirmation on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <fieldset className={`${card} grid gap-4 sm:grid-cols-3`}>
        <legend className="sr-only">Trip details</legend>
        <label className="text-sm font-semibold">
          Trip start date
          <select required className={field} value={date} onChange={(e) => setDate(e.target.value)}>
            <option value="">Select date</option>
            {dates.map((d) => (
              <option key={d} value={d}>
                {label(d)}
              </option>
            ))}
          </select>
          {date ? (
            <span className="mt-1 block text-xs font-normal text-[#a81e2b]">
              You leave Delhi on the night of {shortDate(leaveDate(date))}.
            </span>
          ) : null}
        </label>
        <label className="text-sm font-semibold">
          Travellers (max {MAX_TRAVELLERS})
          <input
            type="number"
            required
            min={1}
            max={MAX_TRAVELLERS}
            className={field}
            value={count}
            onChange={(e) =>
              setCount(Math.min(MAX_TRAVELLERS, Math.max(1, Number(e.target.value) || 1)))
            }
          />
        </label>
        <label className="text-sm font-semibold">
          Room type
          <select className={field} value={room} onChange={(e) => setRoom(e.target.value as RoomType)}>
            {roomTypes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}, {formatCurrency(trip.prices[r.id])}
              </option>
            ))}
          </select>
        </label>
      </fieldset>

      {Array.from({ length: count }, (_, i) => (
        <fieldset key={i} className={card}>
          <legend className="sr-only">Traveller {i + 1}</legend>
          <p className="font-heading text-base font-bold">
            Traveller {i + 1}
            {i === 0 ? " (main contact)" : ""}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Full name, as on ID
              <input name={`name_${i}`} required minLength={2} maxLength={80} className={field} />
            </label>
            {i === 0 ? (
              <>
                <label className="text-sm font-semibold">
                  Mobile number
                  <input
                    name="mobile"
                    type="tel"
                    required
                    pattern="[6-9][0-9]{9}"
                    title="10-digit mobile number"
                    className={field}
                  />
                </label>
                <label className="text-sm font-semibold">
                  Email address
                  <input name="email" type="email" required maxLength={120} className={field} />
                </label>
              </>
            ) : null}
            <label className="text-sm font-semibold">
              ID proof type
              <select name={`idType_${i}`} required className={field} defaultValue="">
                <option value="">Select ID proof</option>
                <option>Aadhaar Card</option>
                <option>Driving Licence</option>
              </select>
            </label>
            <label className="text-sm font-semibold">
              Upload ID proof
              <input
                name={`idFile_${i}`}
                type="file"
                required
                accept="image/jpeg,image/png,application/pdf"
                className={field}
              />
              <span className="mt-1 block text-xs font-normal text-[#56655a]">
                JPG, PNG or PDF, up to 4 MB. You may cover the first 8 Aadhaar digits.
              </span>
            </label>
          </div>
        </fieldset>
      ))}

      <div className={card}>
        <dl className="space-y-2">
          <div className="flex justify-between text-sm">
            <dt>Total price</dt>
            <dd className="font-bold">{formatCurrency(total)}</dd>
          </div>
          <div className="flex items-baseline justify-between">
            <dt className="text-sm font-semibold">Booking amount (30%)</dt>
            <dd className="font-heading text-2xl font-extrabold text-[#a81e2b]">
              {formatCurrency(advance)}
            </dd>
          </div>
        </dl>

        {UPI_ID ? (
          <div className="mt-5 border-t border-[#eef1f4] pt-5">
            <p className="text-sm">
              Pay {formatCurrency(advance)} to UPI ID <strong>{UPI_ID}</strong>, then upload the
              screenshot.
            </p>
            <label className="mt-3 block text-sm font-semibold">
              Payment screenshot
              <input
                name="paymentFile"
                type="file"
                required
                accept="image/jpeg,image/png,application/pdf"
                className={field}
              />
            </label>
          </div>
        ) : (
          <p className="mt-4 border-t border-[#eef1f4] pt-4 text-sm text-[#56655a]">
            No payment now. We confirm your seat first and send payment details on WhatsApp.
          </p>
        )}

        <label className="mt-4 flex gap-2 text-xs leading-relaxed text-[#56655a]">
          <input type="checkbox" required className="mt-0.5" />
          I have permission from every traveller to share these details and ID proofs for this
          booking.
        </label>

        {error ? (
          <p role="alert" className="mt-4 rounded-lg bg-[#fdecef] p-3 text-sm text-[#86141f]">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="mt-4 w-full rounded-xl bg-[#a81e2b] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#86141f] disabled:opacity-60"
        >
          {busy ? "Sending..." : "Submit booking"}
        </button>
      </div>
    </form>
  );
}

/** Winter-closed yatras: collect contact details only. */
export function InterestForm({ trip }: { trip: HolidayTrip }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("busy");
    try {
      await getApiClient().post("/enquiries", {
        name: form.get("name"),
        phone: form.get("phone"),
        email: form.get("email"),
        trekSlug: trip.slug,
        trekTitle: trip.name,
        message: `Tell me when bookings open for ${trip.name}.`,
      });
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className={`${card} text-sm`}>
        Saved. We will contact you when bookings open for {trip.name}.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className={`${card} grid gap-4`}>
      <p className="text-sm text-[#56655a]">
        This yatra is closed in winter. Leave your details and we will contact you when bookings
        open in {trip.opensIn}.
      </p>
      <label className="text-sm font-semibold">
        Full name
        <input name="name" required className={field} />
      </label>
      <label className="text-sm font-semibold">
        Mobile number
        <input name="phone" type="tel" required pattern="[6-9][0-9]{9}" className={field} />
      </label>
      <label className="text-sm font-semibold">
        Email address
        <input name="email" type="email" required className={field} />
      </label>
      {state === "error" ? (
        <p role="alert" className="text-sm text-[#86141f]">
          Your details were not saved. Try again.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={state === "busy"}
        className="rounded-xl bg-[#14452f] px-4 py-3.5 text-sm font-bold text-white disabled:opacity-60"
      >
        Tell me when it opens
      </button>
    </form>
  );
}
