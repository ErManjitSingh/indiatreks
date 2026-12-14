"use client";

import { Flag, Heart, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { BLUR_DATA_URL } from "@/constants/media";
import type { FeaturedTrekCard } from "@/data/homepage";
import { useHasHydrated } from "@/hooks/use-has-hydrated";
import { useWishlistStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils";

interface TrekCardProps {
  trek: FeaturedTrekCard;
}

const grades = ["easy", "moderate", "difficult", "challenging"] as const;

/** Summit height inside the ridge, in percent: 8,000 ft sits low, 19,000 ft near the top. */
function summitHeight(feet: number) {
  const share = Math.min(Math.max((feet - 8000) / 11000, 0), 1);
  return Math.round(34 + share * 50);
}

/** A ridge whose tallest peak rises with the trek's real maximum altitude. */
function Ridge({ altitude }: { altitude: string }) {
  const feet = Number(altitude.replace(/\D/g, ""));
  const height = summitHeight(feet);
  const y = (share: number) => 100 - height * share;

  return (
    <div className="pointer-events-none absolute inset-x-0 -bottom-px h-24">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
        <path
          fill="#fff"
          opacity="0.45"
          d={`M0 100V70L18 ${y(0.7)}L32 78L52 ${y(0.6)}L60 70L84 ${y(0.78)}L100 68V100Z`}
        />
        <path
          fill="#fff"
          d={`M0 100V88L13 76L22 84L40 ${y(0.56)}L48 ${y(0.47)}L66 ${y(1)}L75 ${y(0.62)}L81 ${y(0.68)}L100 82V100Z`}
        />
      </svg>
      {/* Seals the hairline some screens leave between the ridge and the card body */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white" />
      {feet ? (
        <p
          className="absolute left-[66%] flex -translate-x-[7px] items-end gap-1"
          style={{ bottom: `${height - 2}%` }}
        >
          <Flag className="h-4 w-4 fill-[#f2b84b] text-[#f2b84b] drop-shadow" aria-hidden />
          <span className="mb-1 rounded-md bg-[#0f2244] px-1.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-white shadow">
            <span className="sr-only">Highest point </span>
            {altitude}
          </span>
        </p>
      ) : null}
    </div>
  );
}

export function TrekCard({ trek }: TrekCardProps) {
  const hydrated = useHasHydrated();
  const { toggle, has } = useWishlistStore();
  const saved = hydrated && has(trek.id);
  const grade = grades.indexOf(trek.difficulty) + 1;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#dde6f0] bg-white shadow-[0_16px_30px_-18px_rgba(15,34,68,0.45)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-[#dde6f0]">
        <Image
          src={trek.image}
          alt={trek.name}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1280px) 50vw, 25vw"
          placeholder="blur"
          blurDataURL={trek.blurDataURL ?? BLUR_DATA_URL}
          quality={75}
          className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <Ridge altitude={trek.altitude} />
        {trek.badge ? (
          <span className="absolute top-3 left-3 rounded-full bg-[#a81e2b] px-3 py-1 text-xs font-bold text-white shadow-md">
            {trek.badge.charAt(0) + trek.badge.slice(1).toLowerCase()}
          </span>
        ) : null}
      </div>

      <button
        type="button"
        aria-label={saved ? `Remove ${trek.name} from wishlist` : `Save ${trek.name} to wishlist`}
        aria-pressed={saved}
        className={cn(
          "absolute top-3 right-3 z-[2] inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0f2244] shadow-md transition hover:scale-105",
          saved && "text-red-500",
        )}
        onClick={() => toggle(trek.id)}
      >
        <Heart className={cn("h-4 w-4", saved && "fill-current")} />
      </button>

      <div className="flex flex-1 flex-col px-4 pt-2 pb-4">
        <h3 className="font-heading text-[17px] leading-snug font-extrabold tracking-tight text-[#0f2244]">
          {/* The stretched link makes the whole card open the trek */}
          <Link href={`/treks/${trek.slug}`} className="after:absolute after:inset-0 after:z-[1]">
            {trek.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-[#5b6b82]">
          <p className="flex min-w-0 items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#14452f]" aria-hidden />
            <span className="truncate">{trek.location}</span>
          </p>
          {trek.reviewCount > 0 ? (
            <p className="flex shrink-0 items-center gap-1 font-semibold text-[#0f2244]">
              <Star className="h-3.5 w-3.5 fill-[#f2b84b] text-[#f2b84b]" aria-hidden />
              {trek.rating.toFixed(1)}
              <span className="font-normal text-[#5b6b82]">({trek.reviewCount})</span>
            </p>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#f1f6fb] px-3 py-2.5 text-xs font-semibold text-[#0f2244]">
          <p className="flex items-end gap-2">
            <span aria-hidden className="flex items-end gap-0.5">
              {grades.map((name, index) => (
                <span
                  key={name}
                  className={cn("w-1.5 rounded-[1px]", index < grade ? "bg-[#14452f]" : "bg-[#cbd8e6]")}
                  style={{ height: 8 + index * 3 }}
                />
              ))}
            </span>
            <span className="capitalize">{trek.difficulty}</span>
          </p>
          <p>{trek.duration}</p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
          <p>
            <span className="font-heading block text-xl leading-none font-extrabold text-[#a81e2b]">
              {formatCurrency(trek.priceInr)}
            </span>
            <span className="mt-1 block text-[11px] text-[#5b6b82]">per person</span>
          </p>
          <span
            aria-hidden
            className="rounded-xl bg-[#a81e2b] px-4 py-2.5 text-[13px] font-bold text-white transition group-hover:bg-[#86141f]"
          >
            View trek
          </span>
        </div>
      </div>
    </article>
  );
}
