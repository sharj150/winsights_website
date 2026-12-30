"use client";

import { useEffect } from "react";

// Interactions for the opening screen (content/hero-v3.html): the live price strip, the cursor glow and the flip-board line of the headline.
export default function HeroFx() {
  useEffect(() => {
    const hero = document.getElementById("hx");
    if (!hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // Live price strip (TradingView)
    hero.querySelectorAll<HTMLElement>("[data-tv-src]").forEach((slot) => {
      if (slot.dataset.tvLoaded) return;
      slot.dataset.tvLoaded = "1";
      const wrap = document.createElement("div");
      wrap.className = "tradingview-widget-container";
      wrap.style.width = "100%";
      const inner = document.createElement("div");
      inner.className = "tradingview-widget-container__widget";
      inner.style.width = "100%";
      wrap.appendChild(inner);
      const s = document.createElement("script");
      s.type = "text/javascript";
      s.async = true;
      s.src = slot.dataset.tvSrc || "";
      s.innerHTML = slot.dataset.tvConfig || "{}";
      wrap.appendChild(s);
      slot.appendChild(wrap);
    });

    // Cursor glow
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    hero.addEventListener("pointermove", onMove);
    cleanups.push(() => hero.removeEventListener("pointermove", onMove));

    // Split-flap departure board for the headline ending
    const board = document.getElementById("hx-flap");
    if (board && !reduce) {
      const tiles = Array.from(board.querySelectorAll<HTMLElement>(".hx-f"));
      const n = tiles.length;
      const words = ["INVEST IN IT.", "TRADE IT.", "BUY IT.", "SELL IT."].map((w) => w.padEnd(n, " "));
      const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.";
      const timers: number[] = [];
      const setTile = (tile: HTMLElement, ch: string) => {
        const c = tile.firstElementChild as HTMLElement | null;
        if (!c) return;
        tile.classList.toggle("blank", ch === " ");
        c.dataset.c = ch === " " ? "\u00a0" : ch;
        c.classList.remove("flip");
        void c.offsetWidth;
        c.classList.add("flip");
      };
      let current = words[0];
      let wi = 0;
      const flipTo = (target: string) => {
        tiles.forEach((tile, i) => {
          const from = current[i];
          const to = target[i];
          if (from === to) return;
          const steps = 2 + Math.floor(Math.random() * 3);
          let k = 0;
          const run = () => {
            if (k < steps) {
              setTile(tile, charset[Math.floor(Math.random() * charset.length)]);
              k++;
              timers.push(window.setTimeout(run, 50));
            } else {
              setTile(tile, to);
            }
          };
          timers.push(window.setTimeout(run, i * 20));
        });
        current = target;
      };
      const t = window.setInterval(() => {
        if (document.hidden) return;
        wi = (wi + 1) % words.length;
        flipTo(words[wi]);
      }, 6500);
      cleanups.push(() => {
        window.clearInterval(t);
        timers.forEach((x) => window.clearTimeout(x));
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
