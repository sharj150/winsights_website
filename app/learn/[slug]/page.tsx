import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides";
import { findGuide, guideLd, guidePage, guideUrl } from "@/lib/guide-pages";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const g = findGuide(params.slug)!;
  return {
    title: { absolute: `${g.title} | Winsights` },
    description: g.line,
    alternates: { canonical: guideUrl(g.slug) },
    openGraph: { type: "article", url: guideUrl(g.slug), title: g.title, description: g.line, images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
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
