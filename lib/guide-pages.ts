import fs from "fs";
import path from "path";
import { GUIDES, TOPICS, type Guide } from "./guides";
import { withNav } from "./nav";
import { GLOSSARY_GUIDES, SEARCH, UPDATED } from "./guide-search";

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");
const SITE = "https://www.winsightsmarkets.com";
export const guideUrl = (slug: string) => `/learn/${slug}`;
export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

const topicId = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");

// The list of guides on the Learn page, grouped by topic.
export function guideIndex(): string {
  const jump = `<nav class="gd-jump" aria-label="Topics">${TOPICS.map(([name]) => `<a href="#${topicId(name)}">${name}</a>`).join("")}</nav>`;
  return jump + TOPICS.map(([name, intro]) => {
    const rows = GUIDES.filter((g) => g.topic === name)
      .map((g) => `<li><a href="${guideUrl(g.slug)}"><strong>${g.title}</strong><span>${g.line}</span></a></li>`)
      .join("");
    return `<section class="gd-topic" id="${topicId(name)}"><div><h2>${name}</h2><p>${intro}</p></div><ul>${rows}</ul></section>`;
  }).join("\n");
}

const minutes = (g: Guide) => {
  const text = [g.line, ...g.parts.flat(), ...g.example.rows.flat(), g.example.note, ...g.remember, ...SEARCH[g.slug].asks.flat()].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
};

// One guide, using the Learn page's header and footer.
export function guidePage(g: Guide): string {
  const parts = g.parts.map(([h, ...ps]) => `<h2>${h}</h2>${ps.map((p) => `<p>${p}</p>`).join("")}`).join("\n");
  const asks = `<h2>Common questions</h2>${SEARCH[g.slug].asks.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("\n")}`;
  const rows = g.example.rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("");
  const next = g.next
    .map((slug) => findGuide(slug))
    .filter((n): n is Guide => !!n)
    .map((n) => `<li><a href="${guideUrl(n.slug)}"><strong>${n.title}</strong><span>${n.line}</span></a></li>`)
    .join("");
  const head =
    `<nav aria-label="Breadcrumb" style="font-size: 14px; color: #C9CEE6"><a href="/" style="color: #C9CEE6">Home</a> <span aria-hidden="true">/</span> <a href="/learn" style="color: #C9CEE6">Learn</a> <span aria-hidden="true">/</span> ${g.topic}</nav>` +
    `<h1 style="margin: 0; font-weight: 700; font-size: clamp(36px, 4.6vw, 58px); line-height: 1.04; letter-spacing: -0.02em; max-width: 900px">${g.title}</h1>` +
    `<p style="margin: 0; font-size: clamp(19px, 1.8vw, 23px); line-height: 1.5; color: #D9DCEB; max-width: 760px">${g.line}</p>` +
    `<p style="margin: 0; font-size: 14px; color: #C9CEE6">${minutes(g)} minute read</p>`;
  const body =
    `<div class="gd-page"><article class="gd-text">${parts}</article>` +
    `<aside class="gd-side"><div class="gd-example"><div class="gd-label">${g.example.label ?? "Example"}</div><h2>${g.example.title}</h2><table><tbody>${rows}</tbody></table><p>${g.example.note}</p></div>` +
    `<div class="gd-remember"><h2>Remember</h2><ul>${g.remember.map((r) => `<li>${r}</li>`).join("")}</ul></div></aside><div class="gd-text gd-asks">${asks}</div></div>` +
    `<section class="gd-topic gd-next"><div><h2>Read next</h2><p><a href="/learn">See all guides</a></p></div><ul>${next}</ul></section>`;
  return withNav(read("learn.html"), "/learn")
    .replace(/<!--HEAD-->[\s\S]*<!--\/HEAD-->/, () => head)
    .replace(/<!--BODY-->[\s\S]*<!--\/BODY-->/, () => body)
    .replace("utm_medium=learn", "utm_medium=guide");
}

// The glossary, with a link to the full guide under each term that has one.
export function glossaryPage(): string {
  return Object.entries(GLOSSARY_GUIDES).reduce((html, [id, slug]) => {
    const start = html.indexOf(`<div id="${id}"`);
    const end = html.indexOf("</div>", start);
    if (start < 0) throw new Error(`No glossary entry called ${id}`);
    return `${html.slice(0, end)}<a class="term-guide" href="${guideUrl(slug)}" style="font-size: 16px; font-weight: 600; color: #001470; text-underline-offset: 4px; align-self: flex-start">Read the guide: ${findGuide(slug)!.title}</a>\n${html.slice(end)}`;
  }, withNav(read("glossary.html"), "/learn"));
}

export function guideLd(g: Guide): object[] {
  const url = SITE + guideUrl(g.slug);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: SEARCH[g.slug].desc,
      datePublished: "2026-12-30",
      dateModified: UPDATED,
      author: { "@type": "Organization", name: "Winsights", url: `${SITE}/about` },
      publisher: { "@type": "Organization", name: "Winsights", url: `${SITE}/`, logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png` } },
      mainEntityOfPage: url,
      image: `${SITE}/og-image.png`,
      inLanguage: "en-GB",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Learn", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];
}
