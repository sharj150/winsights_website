"use client";

import { useEffect } from "react";

// Interactions for the opening screen (content/hero-v3.html): the live price strip, the cursor glow,
// the flip-board line of the headline and the gold price line in the background.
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

    // Background price action: a faint, slowly scrolling market line behind the hero.
    // It moves at random but always climbs: RISE is how far up it goes from left to right, and the
    // random part can never move far enough from the middle to cancel that out.
    const canvas = document.getElementById("hx-bgchart") as HTMLCanvasElement | null;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      const step = 9;
      const RISE = 0.55;
      let w = 0, h = 0, raf = 0, offset = 0, visible = true;
      let price = 0.5, trend = 0, pts: number[] = [];
      const next = () => {
        if (Math.random() < 0.04) trend = (Math.random() - 0.5) * 0.012;
        const shock = Math.random() < 0.03 ? (Math.random() - 0.5) * 0.09 : 0;
        price += trend + (Math.random() - 0.5) * 0.022 + shock + (0.5 - price) * 0.03;
        price = Math.min(0.74, Math.max(0.26, price));
        return price;
      };
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = hero.clientWidth;
        h = hero.clientHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.ceil(w / step) + 3;
        while (pts.length < count) pts.push(next());
        pts = pts.slice(-count);
        draw();
      };
      const top = () => h * 0.28;
      const span = () => h * 0.55;
      const x = (i: number) => i * step - offset;
      const yAt = (i: number) => top() + (1 - pts[i] - RISE * (x(i) / w - 0.5)) * span();
      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        const path = () => {
          ctx.beginPath();
          ctx.moveTo(x(0), yAt(0));
          for (let i = 1; i < pts.length; i++) ctx.lineTo(x(i), yAt(i));
        };
        const grad = ctx.createLinearGradient(0, top(), 0, h);
        grad.addColorStop(0, "rgba(242,169,59,0.10)");
        grad.addColorStop(1, "rgba(242,169,59,0)");
        path();
        ctx.lineTo(x(pts.length - 1), h);
        ctx.lineTo(x(0), h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
        path();
        ctx.strokeStyle = "rgba(242,169,59,0.32)";
        ctx.lineWidth = 2;
        ctx.lineJoin = "round";
        ctx.stroke();
        // last price marker
        const li = pts.length - 2;
        ctx.setLineDash([3, 6]);
        ctx.strokeStyle = "rgba(242,169,59,0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, yAt(li));
        ctx.lineTo(w, yAt(li));
        ctx.stroke();
        ctx.setLineDash([]);
      };
      const frame = () => {
        if (visible && !document.hidden) {
          offset += 0.35;
          if (offset >= step) {
            offset -= step;
            pts.shift();
            pts.push(next());
          }
          draw();
        }
        raf = requestAnimationFrame(frame);
      };
      resize();
      if (!reduce) raf = requestAnimationFrame(frame);
      const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
      io.observe(hero);
      window.addEventListener("resize", resize);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", resize);
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
