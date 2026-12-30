import type { Metadata } from "next";
import { StaticPage } from "@/lib/static-page";
import { guideIndex } from "@/lib/guide-pages";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: { absolute: "Learn to invest and trade: free UK guides | Winsights" },
  description: `${GUIDES.length} free, plain-English guides to investing and trading for UK investors, each with a worked example, plus a 50-term market jargon glossary.`,
  alternates: { canonical: "/learn" },
  openGraph: { type: "website", url: "/learn", title: "Learn the markets, free | Winsights", images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
};

export default function LearnPage() {
  return <StaticPage html="learn.html" ld="learn-ld.json" current="/learn" fill={{ "<!--GUIDES-->": guideIndex() }} />;
}
