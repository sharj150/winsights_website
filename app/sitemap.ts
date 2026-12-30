import type { MetadataRoute } from "next";
import { UPDATED } from "@/lib/guide-search";
import { guideUrl } from "@/lib/guide-pages";
import { GUIDES } from "@/lib/guides";

export const dynamic = "force-static";

// Change a page's date here when its content changes. New guides are added by themselves.
const PAGES: [path: string, updated: string][] = [
  ["/", "2026-12-30"],
  ["/about", "2026-11-08"],
  ["/learn", UPDATED],
  ["/learn/market-jargon", UPDATED],
  ["/learn/choosing-a-trading-community", "2026-11-08"],
  ["/refer", "2026-12-29"],
  ["/terms", "2026-12-30"],
  ["/privacy", "2026-11-14"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...GUIDES.map((g): [string, string] => [guideUrl(g.slug), UPDATED])].map(([path, updated]) => ({
    url: `https://www.winsightsmarkets.com${path}`,
    lastModified: updated,
  }));
}
