import fs from "fs";
import path from "path";
import { chatDemo } from "./chat-demo";
import { GUIDES } from "./guides";
import { withNav } from "./nav";
import { previewLinks } from "./preview";

// Set to false to hide the 30-day free trial (trial card, bottom bar, hero/nav/CTA buttons fall back to membership).
export const TRIAL_ENABLED = true;

// beehiiv subscribe link for The Winsights Open Desk. The newsletter section shows once this is set.
export const NEWSLETTER_URL = "https://winsights.beehiiv.com/subscribe?utm_source=website&utm_medium=homepage";

// Set to true once the 2027 investment report is in the newsletter. It changes the wording in the hero and the newsletter section.
export const REPORT_OUT = false;

const REPORT = REPORT_OUT
  ? { LINK: "Read our 2027 investment report", TITLE: "Read our 2027 investment report.", LINE: "It’s free in our weekly newsletter.", BUTTON: "Get the report and newsletter" }
  : { LINK: "Be first to read our 2027 investment report", TITLE: "Be first to read our 2027 investment report.", LINE: "It’s on its way, and it’s free for newsletter readers.", BUTTON: "Join the newsletter" };

// Instagram Reel links for the "Watch" section (e.g. "https://www.instagram.com/reel/ABC123/").
// Leave empty to show a compact "follow us" band instead of embedded videos.
// Reels section is switched off: put <!--REELS_SECTION--> back in content/home-v3.html (after the founder section) to show it again.
export const REELS: string[] = [];

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");

// The homepage is content/home-v3.html, with its opening screen, trial card and newsletter card in files of their own.
export function renderHome(): string {
  const charts: Record<string, string> = JSON.parse(read("research-charts.json"));
  let html = withNav(read("home-v3.html"))
    .replace("<!--HERO-->", read("hero-v3.html"))
    .replace("<!--CHAT_DEMO-->", chatDemo)
    .replace(/<!--SPARK:(\w+)-->/g, (_, id: string) => charts[id])
    .replace("<!--TRADE_CHART-->", () => read("trade-chart.html"))
    .replace("<!--TRIAL_SECTION-->", TRIAL_ENABLED ? read("trial-section.html") : "")
    .replace("<!--TRIAL_BAR-->", TRIAL_ENABLED ? read("trial-bar.html") : "")
    .replace("<!--NEWSLETTER_SECTION-->", NEWSLETTER_URL ? read("newsletter-section.html").split("__NEWSLETTER_URL__").join(NEWSLETTER_URL) : "")
    .replace("<!--REELS_SECTION-->", reelsSection())
    .replace("__GUIDES__", String(GUIDES.length));
  html = html.replace(/__REPORT_(LINK|TITLE|LINE|BUTTON)__/g, (_, k: keyof typeof REPORT) => REPORT[k]);
  if (!TRIAL_ENABLED) {
    html = html
      .split('href="#trial"').join('href="#membership"')
      .split('href="/#trial"').join('href="/#membership"')
      .split("Start your 30-day free trial").join("Become a member")
      .split("Start free trial").join("Join now");
  }
  return previewLinks(html) + faqSchema(html) + membershipSchema();
}

function reelsSection(): string {
  const follow =
    '<div style="display: flex; flex-wrap: wrap; gap: 12px">' +
    '<a href="https://instagram.com/joinwinsights/" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 10px; background: #001470; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 17px; padding: 15px 24px; border-radius: 999px"><img src="/images/v2/instagram.svg" alt="" style="width: 18px; height: 18px"> Watch on Instagram</a>' +
    '<a href="https://www.tiktok.com/@joinwinsights" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 10px; color: #001470; text-decoration: none; font-weight: 600; font-size: 17px; padding: 14px 22px; border-radius: 999px; border: 1.5px solid #001470">TikTok</a>' +
    "</div>";
  const head = (extra: string) =>
    '<div style="display: flex; flex-wrap: wrap; gap: 20px 48px; align-items: flex-end; justify-content: space-between">' +
    '<div style="display: flex; flex-direction: column; gap: 14px; max-width: 620px">' +
    '<div style="font-size: 14px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #464C66">Watch</div>' +
    '<h2 style="margin: 0; font-weight: 700; font-size: clamp(32px, 3.6vw, 48px); line-height: 1.04; letter-spacing: -0.015em">The markets, explained in 60 seconds.</h2>' +
    '<p style="margin: 0; font-size: 18px; line-height: 1.55; color: #464C66">Short breakdowns from SHARJ on what’s moving the markets, and what it means for you. New every week on @joinwinsights.</p>' +
    "</div>" + extra + "</div>";
  const open = '<section id="reels" style="background: #FFFFFF; border-top: 1px solid #DCDAD2; border-bottom: 1px solid #DCDAD2"><div style="max-width: 1200px; margin: 0 auto; padding: 88px 24px; display: flex; flex-direction: column; gap: 36px">';
  if (!REELS.length) return open + head(follow) + "</div></section>";
  const btn = (dir: string, label: string, d: string) =>
    `<button type="button" data-carousel-${dir}="reels-track" aria-label="${label}" style="width: 48px; height: 48px; border-radius: 999px; border: 1px solid #DCDAD2; background: #FFFFFF; color: #001470; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg></button>`;
  const slides = REELS.map(
    (url, i) =>
      `<div class="w2-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${REELS.length}" style="display: flex; justify-content: center"><blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14" style="background: #FFFFFF; border: 1px solid #DCDAD2; border-radius: 14px; margin: 0; min-width: 280px; max-width: 400px; width: 100%; padding: 0"><a href="${url}" target="_blank" rel="noopener" style="display: block; padding: 24px; color: #001470; font-weight: 600">Watch on Instagram</a></blockquote></div>`
  );
  const controls = '<div style="display: flex; gap: 10px">' + btn("prev", "Previous reels", "M15 5l-7 7 7 7") + btn("next", "Next reels", "M9 5l7 7-7 7") + "</div>";
  return open + head(controls) + '<div id="reels-track" class="w2-track" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Winsights reels">' + slides.join("") + "</div>" + follow + "</div></section>";
}

// The three plans, so search engines can show the price. Keep in step with the price table.
function membershipSchema(): string {
  const offer = (name: string, price: string, unit: string) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: "GBP",
    availability: "https://schema.org/InStock",
    url: "https://www.winsightsmarkets.com/#membership",
    priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "GBP", unitText: unit },
  });
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Winsights membership",
    description: "Market research, daily trade and investment ideas, and financial education on WhatsApp and in a member portal.",
    image: "https://www.winsightsmarkets.com/og-image.png",
    brand: { "@type": "Brand", name: "Winsights" },
    offers: [offer("Monthly", "50.00", "month"), offer("Quarterly", "120.00", "quarter"), offer("Annual", "400.00", "year")],
  });
  return `<script type="application/ld+json">${json}</script>`;
}

// FAQPage structured data built from the FAQ answers on the page, so it always matches what visitors see.
function faqSchema(html: string): string {
  const strip = (x: string) => x.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const items: { "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }[] = [];
  const re = /<details class="faq"><summary[^>]*>([\s\S]*?)<span class="faq-plus"[\s\S]*?<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    items.push({ "@type": "Question", name: strip(m[1]), acceptedAnswer: { "@type": "Answer", text: strip(m[2]) } });
  }
  if (!items.length) return "";
  const json = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items });
  return `<script type="application/ld+json">${json.replace(/</g, "\\u003c")}</script>`;
}
