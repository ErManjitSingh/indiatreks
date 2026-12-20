import { NextResponse } from "next/server";

import { holidayTrips } from "@/config/holiday-departures";
import { siteConfig } from "@/config/site";
import { thinBlogPosts } from "@/config/thin-blog-posts";
import { fetchSitemapXml } from "@/lib/api/seo";

function departuresSitemap() {
  const base = siteConfig.url.replace(/\/$/, "");
  const urls = holidayTrips
    .map((trip) => `<url><loc>${base}/departures/${trip.slug}</loc></url>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

export const revalidate = 3600;

export async function GET(
  _request: Request,
  context: { params: Promise<{ name: string }> },
) {
  const { name } = await context.params;
  const clean = name.replace(/\.xml$/i, "");
  // Departure pages live in the frontend config, so their sitemap is built here
  let xml = clean === "departures" ? departuresSitemap() : await fetchSitemapXml(clean);
  // A sitemap should not list pages that ask not to be indexed
  if (xml && clean === "blogs") {
    xml = xml.replace(/<url>[\s\S]*?<\/url>/g, (entry) => {
      const slug = entry.match(/\/blogs\/([^<?#/]+)<\/loc>/)?.[1];
      return slug && thinBlogPosts.has(slug) ? "" : entry;
    });
  }

  if (!xml) {
    return new NextResponse(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
