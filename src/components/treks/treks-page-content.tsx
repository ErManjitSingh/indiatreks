import Link from "next/link";
import { Suspense } from "react";

import { TreksExplorer } from "@/components/treks/treks-explorer";
import { Seo } from "@/components/seo";
import { TrekCardSkeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import type { TrekListingItem } from "@/types/trek-listing";

interface TreksPageContentProps {
  treks: TrekListingItem[];
}

export function TreksPageContent({ treks }: TreksPageContentProps) {
  return (
    <>
      <Seo
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Treks", href: "/treks" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Explore All Himalayan Treks",
            description:
              "Browse premium Himalayan treks by destination, difficulty, duration, season, and budget.",
            url: `${siteConfig.url}/treks`,
            isPartOf: {
              "@type": "WebSite",
              name: siteConfig.name,
              url: siteConfig.url,
            },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: treks.length,
              itemListElement: treks.map((trek, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${siteConfig.url}/treks/${trek.slug}`,
                name: trek.title,
              })),
            },
          }),
        }}
      />

      <Suspense
        fallback={
          // This is what the server sends, so it carries the heading and a link to every trek
          <div className="bg-[#F7F8F6]">
            <Container className="py-10">
              <h1 className="mb-8 font-heading text-3xl font-extrabold text-[#122016]">
                Himalayan Treks and Trekking Packages
              </h1>
              <div className="grid gap-5 sm:grid-cols-2">
                <TrekCardSkeleton />
                <TrekCardSkeleton />
                <TrekCardSkeleton />
                <TrekCardSkeleton />
              </div>
              <ul className="mt-10 grid gap-2 text-sm sm:grid-cols-3">
                {treks.map((trek) => (
                  <li key={trek.slug}>
                    <Link href={`/treks/${trek.slug}`} className="text-[#084028] hover:underline">
                      {trek.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        }
      >
        <TreksExplorer initialTreks={treks} />
      </Suspense>
    </>
  );
}
