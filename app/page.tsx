import type { Metadata } from "next";
import { caslon } from "./brand-fonts";
import Script from "next/script";
import { renderHome, REELS } from "@/lib/home";
import CarouselControls from "@/components/CarouselControls";
import HeroFx from "@/components/HeroFx";
import ChatDemo from "@/components/ChatDemo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <main className={caslon.variable} dangerouslySetInnerHTML={{ __html: renderHome() }} />
      <CarouselControls />
      <HeroFx />
      <ChatDemo />
      {REELS.length > 0 && <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />}
    </>
  );
}
