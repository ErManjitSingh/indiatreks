"use client";

import dynamic from "next/dynamic";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseMedical,
  CalendarDays,
  ChevronDown,
  Clock3,
  MapPin,
  MessageCircle,
  Mountain,
  Play,
  Search,
  ShieldCheck,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ComponentType } from "react";

import { FestiveCountdown } from "@/components/festive/countdown";
import { Fireworks } from "@/components/festive/fireworks";
import { Snowfall } from "@/components/festive/snowfall";
import { HolidayDepartures } from "@/components/home/holiday-departures";
import { DestinationPostcard } from "@/components/home/destination-postcard";
import { festiveYear, isFestive } from "@/config/season";
import { budgetLabelToPriceRange } from "@/lib/trek-filters";
import { useSiteContent } from "@/providers/site-content-provider";

const BlogsSection = dynamic(
  () => import("@/components/home/blogs-section").then((m) => m.BlogsSection),
  {
    loading: () => <div className="mx-auto h-64 max-w-6xl animate-pulse rounded-2xl bg-muted" />,
  },
);

const HomeTrekCollections = dynamic(
  () =>
    import("@/components/home/home-trek-collections").then((m) => m.HomeTrekCollections),
  {
    loading: () => <div className="mx-auto h-72 max-w-6xl animate-pulse rounded-2xl bg-muted" />,
  },
);

const heroImage = "/images/heroes/home-mobile-hero.jpg";
const serviceChips: Array<{
  title: string;
  icon: LucideIcon;
  card: string;
  iconWrap: string;
}> = [
  {
    title: "Expert Leaders",
    icon: UserRound,
    card: "bg-[#eef8e4] ring-[#d4ebbc]",
    iconWrap: "bg-[#8BC34A] text-white",
  },
  {
    title: "Safety First",
    icon: ShieldCheck,
    card: "bg-[#fff3e8] ring-[#f5d5b8]",
    iconWrap: "bg-[#F97316] text-white",
  },
  {
    title: "Small Group",
    icon: Users,
    card: "bg-[#e8f3ff] ring-[#c5def8]",
    iconWrap: "bg-[#3B82F6] text-white",
  },
  {
    title: "Medical Support",
    icon: BriefcaseMedical,
    card: "bg-[#fdecef] ring-[#f5c9d2]",
    iconWrap: "bg-[#E11D48] text-white",
  },
  {
    title: "Best Price",
    icon: BadgeCheck,
    card: "bg-[#e7f7f2] ring-[#bfe8da]",
    iconWrap: "bg-[#0D9488] text-white",
  },
];

const whyStats = [
  { value: "10,000+", label: "Happy Trekkers" },
  { value: "250+", label: "Treks Across India" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction" },
];

/** Exact mobile homepage from mockup — shown via parent `md:hidden`. */
export function MobileHome() {
  return (
    <div className="bg-[#f5f6f4]">
      <MobileHero />
      <MobileSearchCard />
      {isFestive ? <FestiveCountdown /> : null}
      <MobileServiceRow />
      {isFestive ? (
        <div className="mt-6">
          <HolidayDepartures />
        </div>
      ) : null}
      <HomeTrekCollections variant="mobile" />
      <MobileDestinations />
      <MobileWhyStats />
      <MobileExpertCta />
      <BlogsSection />
    </div>
  );
}

function MobileHero() {
  return (
    <section className="relative isolate min-h-[58svh] overflow-hidden bg-[#0b1220] text-white">
      <Image
        src={heroImage}
        alt="Night camping under the Milky Way in the Himalayas"
        fill
        priority
        quality={70}
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.35)_0%,rgba(8,12,20,0.25)_40%,rgba(8,12,20,0.82)_100%)]" />

      {isFestive ? <Fireworks /> : null}
      {isFestive ? <Snowfall /> : null}

      <div className="relative z-[3] flex min-h-[58svh] flex-col justify-end px-4 pt-20 pb-24">
        {isFestive ? (
          <>
            <h1 className="font-heading text-[2.35rem] leading-[1.05] font-extrabold tracking-tight text-white">
              <span className="mb-2 block font-body text-[13px] leading-snug font-semibold tracking-normal text-[#f7d38a]">
                Winter treks and holiday trips in the Himalayas
              </span>
              Merry Christmas
              <span className="mt-1 block font-brush text-[2.5rem] leading-[1.05] font-bold text-[#F2B84B]">
                &amp; Happy New Year {festiveYear}
              </span>
            </h1>
            <p className="mt-3 max-w-[20rem] text-[13px] leading-relaxed text-white/90">
              Spend the holidays on a snow trail. Winter treks in the Himalayas with expert local guides.
            </p>
          </>
        ) : (
          <>
            <p className="text-[10px] font-bold tracking-[0.2em] text-lime uppercase">
              Explore India&apos;s Most Incredible Treks
            </p>
            <h1 className="mt-2 font-heading text-[2.75rem] leading-[1] font-extrabold tracking-tight text-white uppercase">
              <span className="block text-white">Explore India&apos;s</span>
              <span className="mt-1 block font-brush text-[3.5rem] font-bold normal-case leading-[0.9] text-lime">
                Wild Side
              </span>
            </h1>
            <p className="mt-3 max-w-[20rem] text-[13px] leading-relaxed text-white/80">
              Curated Himalayan treks with expert local guides &amp; unforgettable mountain experiences.
            </p>
          </>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href={isFestive ? "#holiday-departures" : "/treks"}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#063321] bg-[#084028] px-5 py-2.5 text-xs font-bold !text-white"
          >
            {isFestive ? "See holiday departures" : "Explore Treks"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <button type="button" className="inline-flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/10">
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden />
            </span>
            <span className="text-left text-[11px] leading-tight">
              <span className="block font-semibold">Watch Film</span>
              <span className="text-white/60">Experience Himalayas</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function MobileSearchCard() {
  const router = useRouter();
  const { heroSearchOptions } = useSiteContent();
  const [destination, setDestination] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [duration, setDuration] = useState("");
  const [month, setMonth] = useState("");
  const [budget, setBudget] = useState("");

  const onSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (difficulty) params.set("difficulty", difficulty.toLowerCase());
    if (duration) {
      if (duration.startsWith("2")) params.set("duration", "1-2,3-4");
      else if (duration.startsWith("4")) params.set("duration", "3-4,5-7");
      else if (duration.startsWith("7")) params.set("duration", "5-7,8+");
      else if (duration.startsWith("10")) params.set("duration", "8+");
    }
    if (month) params.set("month", month);
    if (budget) {
      const range = budgetLabelToPriceRange(budget);
      if (range.priceMin != null) params.set("priceMin", String(range.priceMin));
      if (range.priceMax != null) params.set("priceMax", String(range.priceMax));
    }
    router.push(`/treks${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="relative z-20 -mt-14 px-4">
      <form
        className="rounded-2xl bg-white p-4 shadow-[0_14px_36px_rgba(15,23,42,0.12)]"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
      >
        <p className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#084028] uppercase">
          <Mountain className="h-3.5 w-3.5 text-[#388030]" aria-hidden />
          Find Your Perfect Trek
        </p>

        <div className="grid grid-cols-3 gap-2">
          <MiniField
            icon={MapPin}
            label="Destination"
            placeholder="Any"
            value={destination}
            onChange={setDestination}
            options={heroSearchOptions.destinations}
          />
          <MiniField
            icon={Mountain}
            label="Difficulty"
            placeholder="Any"
            value={difficulty}
            onChange={setDifficulty}
            options={heroSearchOptions.difficulties}
          />
          <MiniField
            icon={Clock3}
            label="Duration"
            placeholder="Any"
            value={duration}
            onChange={setDuration}
            options={heroSearchOptions.durations}
          />
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <MiniField
            icon={CalendarDays}
            label="Month"
            placeholder="Any"
            value={month}
            onChange={setMonth}
            options={heroSearchOptions.months}
          />
          <MiniField
            icon={Wallet}
            label="Budget"
            placeholder="Any"
            value={budget}
            onChange={setBudget}
            options={heroSearchOptions.budgets}
          />
        </div>

        <button
          type="submit"
          className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d0d5cc] bg-white py-3.5 text-sm font-extrabold text-[#1A1A1A]"
        >
          <Search className="h-4 w-4" aria-hidden />
          Search Treks
        </button>
      </form>
    </div>
  );
}

function MiniField({
  icon: Icon,
  label,
  placeholder,
  value,
  onChange,
  options,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="relative rounded-xl border border-[#e8ece6] bg-[#f8faf7] px-2 py-2">
      <span className="mb-1 flex items-center gap-1 text-[9px] font-semibold tracking-wide text-[#6b7668] uppercase">
        <Icon className="h-3 w-3 text-[#388030]" aria-hidden />
        {label}
      </span>
      <select
        className="h-6 w-full appearance-none bg-transparent pr-4 text-[11px] font-bold text-[#14201a] outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 bottom-2.5 h-3 w-3 text-[#9aa39a]" />
    </label>
  );
}

function MobileServiceRow() {
  return (
    <section className="px-4 pt-4" aria-label="Service highlights">
      <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {serviceChips.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.title}
              className={`flex w-[88px] shrink-0 flex-col items-center gap-1.5 rounded-xl px-1.5 py-2 text-center ring-1 ${item.card}`}
            >
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full shadow-sm ${item.iconWrap}`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              </span>
              <span className="text-[9px] leading-tight font-bold text-[#14201a]">
                {item.title}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function MobileDestinations() {
  const { destinationShowcases } = useSiteContent();
  return (
    <section className="px-4 pt-7" aria-labelledby="mobile-destinations-heading">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#388030] uppercase">
            <Mountain className="h-3.5 w-3.5" aria-hidden />
            Explore India
          </p>
          <h2
            id="mobile-destinations-heading"
            className="mt-1 font-heading text-lg font-extrabold tracking-tight text-[#14201a]"
          >
            Destinations
          </h2>
          <p className="mt-1 max-w-[16rem] text-[11px] leading-snug text-[#6b7668]">
            From alpine meadows to high desert trails.
          </p>
        </div>
        <Link
          href="/destinations"
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#084028]/20 bg-white px-3 py-1.5 text-[11px] font-bold text-[#084028]"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>

      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pt-1 pb-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {destinationShowcases.map((dest) => (
          <div key={dest.id} className="w-[76%] max-w-[280px] shrink-0">
            <DestinationPostcard dest={dest} />
          </div>
        ))}
      </div>
    </section>
  );
}

function MobileWhyStats() {
  return (
    <section className="px-4 pt-7">
      <h2 className="mb-3 font-heading text-base font-extrabold tracking-tight text-[#14201a]">
        Why Trek With Us?
      </h2>
      <ul className="grid grid-cols-2 gap-2.5">
        {whyStats.map((stat) => (
          <li
            key={stat.label}
            className="rounded-2xl bg-white px-3.5 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.04)] ring-1 ring-[#e8ece6]"
          >
            <p className="font-heading text-lg font-extrabold text-[#084028]">{stat.value}</p>
            <p className="mt-1 text-[11px] leading-snug text-[#6b7668]">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MobileExpertCta() {
  const { site } = useSiteContent();
  const wa = `https://wa.me/${String(site.whatsapp ?? "").replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi! I need help choosing a trek.",
  )}`;

  return (
    <section className="px-4 pt-6 pb-8">
      <div className="relative overflow-hidden rounded-2xl bg-[#084028] px-4 py-5 text-white">
        <div className="max-w-[75%]">
          <p className="font-heading text-[15px] font-bold leading-snug">
            Not sure which trek is for you?
          </p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-white/75">
            Talk to our trek expert and get personalized recommendations.
          </p>
        </div>
        <Link
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="absolute top-1/2 right-4 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white text-[#1A1A1A] shadow-[0_8px_20px_rgba(0,0,0,0.25)]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
