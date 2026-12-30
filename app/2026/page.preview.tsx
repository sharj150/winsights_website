import type { Metadata } from "next";
import Reel2026 from "@/components/Reel2026";
import { render2026 } from "@/lib/reel-2026";

// Made for the 2026 goals reel. The file name ends in .preview.tsx, so only the preview website builds it (see next.config.js).
export const metadata: Metadata = {
  title: { absolute: "Winsights Portfolio 2026" },
  description: "What we sold in 2026, and how it did.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <main dangerouslySetInnerHTML={{ __html: render2026() }} />
      <Reel2026 />
    </>
  );
}
