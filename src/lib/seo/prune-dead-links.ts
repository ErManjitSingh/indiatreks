import { fetchSitemapXml } from "@/lib/api/seo";

/**
 * Generated blog posts link to many posts and destinations that were never
 * published. The sitemaps list what really exists, so anything else is dropped.
 */
export async function getDeadLinkChecker() {
  const xml = await Promise.all([fetchSitemapXml("blogs"), fetchSitemapXml("destinations")]);
  const [blogs, destinations] = xml.map(
    (body) =>
      new Set(
        Array.from(body?.matchAll(/<loc>[^<]*?(\/(?:blogs|destinations)\/[^<?#/]+)<\/loc>/g) ?? [], (m) => m[1]),
      ),
  );

  return (url: string) => {
    const path = url.replace(/^https?:\/\/treks\.indiaholidaydestination\.com/, "").split(/[?#]/)[0].replace(/\/$/, "");
    const known = path.startsWith("/blogs/") ? blogs : path.startsWith("/destinations/") ? destinations : null;
    // An empty list means the sitemap could not be read: keep the link
    return Boolean(known?.size) && !known!.has(path);
  };
}

/** Turns dead markdown links back into plain text, and drops list items that were only that link. */
export function pruneMarkdownLinks(content: string, isDead: (url: string) => boolean) {
  return content
    .replace(/^[ \t]*[-*+] \[[^\]]*\]\(([^)\s]+)\)[ \t]*(?:\r?\n|$)/gm, (line, url) => (isDead(url) ? "" : line))
    .replace(/(?<!!)\[([^\]]*)\]\(([^)\s]+)\)/g, (link, text, url) => (isDead(url) ? text : link));
}
