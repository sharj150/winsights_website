"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The menu (content/nav.html): turns solid once you scroll, marks the section you're reading, and closes on phones.
export default function NavFx() {
  const path = usePathname();
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".nb");
    if (!bar) return;
    const root = document.documentElement;
    const links = Array.from(bar.querySelectorAll<HTMLAnchorElement>('.nb-links a[href^="/#"]'));
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".hv section[id]"));
    // The free trial bar (content/trial-bar.html). It takes you to the trial card, or to the checkout if the card is already on screen.
    const hero = document.getElementById("hx");
    const card = document.getElementById("trial");
    const checkout = card?.querySelector("a.hv-btn")?.getAttribute("href");
    const barButton = document.querySelector(".tb a");
    let queued = false;
    let last = window.scrollY;
    const update = () => {
      queued = false;
      root.toggleAttribute("data-nav-solid", bar.getBoundingClientRect().top <= 0 && window.scrollY > 12);
      root.toggleAttribute("data-scrolled", window.scrollY > 200);
      // On phones the WhatsApp button steps aside while you read down, and returns when you scroll up or reach the end (styles in content/home-v3.html)
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        root.toggleAttribute("data-down", y > last && y + window.innerHeight < root.scrollHeight - 40);
        last = y;
      }
      root.toggleAttribute("data-past-hero", !!hero && hero.getBoundingClientRect().bottom <= bar.offsetHeight);
      if (card && checkout && barButton) {
        const { top, bottom } = card.getBoundingClientRect();
        barButton.setAttribute("href", top < window.innerHeight * 0.6 && bottom > window.innerHeight * 0.3 ? checkout : "#trial");
      }
      const line = window.innerHeight * 0.4;
      const here = sections.filter((s) => s.getBoundingClientRect().top < line).pop();
      links.forEach((a) => {
        if (here && a.hash === `#${here.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const onScroll = () => {
      if (!queued) requestAnimationFrame(update);
      queued = true;
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    const menu = bar.querySelector<HTMLDetailsElement>(".nb-menu");
    const onClick = (e: Event) => {
      if (menu && !(e.target as HTMLElement).closest(".nb-menu summary")) menu.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (menu && e.key === "Escape") menu.open = false;
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [path]);
  return null;
}
