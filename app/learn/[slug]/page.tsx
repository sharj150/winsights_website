import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides";
import { SEARCH } from "@/lib/guide-search";
import { findGuide, guideLd, guidePage, guideUrl } from "@/lib/guide-pages";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const g = findGuide(params.slug)!;
  const s = SEARCH[g.slug];
  return {
    title: { absolute: `${s.title} | Winsights` },
    description: s.desc,
    alternates: { canonical: guideUrl(g.slug) },
    openGraph: { type: "article", url: guideUrl(g.slug), title: s.title, description: s.desc, images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
  };
}

export default function GuidePage({ params }: Props) {
  const g = findGuide(params.slug)!;
  return (
    <>
      {guideLd(g).map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />
      ))}
      <main dangerouslySetInnerHTML={{ __html: guidePage(g) }} />
    </>
  );
}
