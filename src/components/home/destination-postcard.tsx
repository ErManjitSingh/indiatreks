import { Mountain, Trees, Waves } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { BLUR_DATA_URL } from "@/constants/media";
import type { DestinationShowcase } from "@/data/homepage";
import { getDestinationShowcaseHref } from "@/lib/destination-links";
import { cn } from "@/lib/utils";

const icons = {
  mountain: Mountain,
  temple: Mountain,
  desert: Mountain,
  lake: Waves,
  pine: Trees,
};

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

/** A region drawn as a holiday postcard, with the best time to go on its stamp. */
export function DestinationPostcard({
  dest,
  className,
}: {
  dest: DestinationShowcase;
  className?: string;
}) {
  const Icon = icons[dest.icon] ?? Mountain;

  return (
    <Link
      href={getDestinationShowcaseHref(dest.slug, dest.name)}
      className={cn(
        "group flex h-full flex-col rounded-xl bg-white p-2.5 shadow-[0_18px_32px_-16px_rgba(15,34,68,0.5)] ring-1 ring-[#0f2244]/10 transition duration-300 motion-reduce:transition-none",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#dde6f0]">
        <Image
          src={dest.image}
          alt=""
          fill
          sizes="(max-width: 768px) 80vw, 300px"
          placeholder="blur"
          blurDataURL={dest.blurDataURL ?? BLUR_DATA_URL}
          quality={75}
          className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#081633] via-[#081633]/45 via-35% to-transparent to-65%" />

        {/* Postage stamp: the dotted background punches the perforated edge */}
        <span className="absolute top-2.5 right-2.5 block h-[5rem] w-[4.375rem] rotate-3 bg-[radial-gradient(circle,transparent_0_3px,#fff_3.5px)] [background-position:-5px_-5px] [background-size:10px_10px] p-[5px] drop-shadow-md">
          <span className="flex h-full w-full flex-col items-center justify-center gap-1 bg-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a81e2b] text-white">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-[9px] leading-none font-bold whitespace-nowrap text-[#0f2244]">
              <span className="sr-only">Best time </span>
              {dest.bestTime}
            </span>
          </span>
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3.5">
          <p className="font-brush text-2xl leading-none text-[#f7d38a]">{sentence(dest.badge)}</p>
          <h3 className="font-heading mt-1.5 text-2xl leading-tight font-extrabold tracking-tight text-balance text-white">
            {dest.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1">
        <p className="line-clamp-2 min-h-[2.6rem] text-[13px] leading-relaxed text-[#4d5b6f]">
          {dest.description}
        </p>
        <ul className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-[#c6d3e3] pt-3 text-xs font-bold text-[#14452f]">
          <li>{dest.trekCountLabel}</li>
          <li>{dest.destinationCountLabel}</li>
        </ul>
        <span className="mt-3 flex items-center justify-center rounded-lg bg-[#0f2244] px-3 py-2.5 text-[13px] font-bold text-white transition group-hover:bg-[#a81e2b]">
          Explore region
        </span>
      </div>
    </Link>
  );
}
