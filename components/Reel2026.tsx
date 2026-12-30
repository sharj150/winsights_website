"use client";

import { useEffect } from "react";

// Teradyne's closing price each trading day, 2 June 2025 to 2 June 2026.
const PRICES = [79.49, 81.45, 82.06, 81.74, 85.23, 86.8, 88.7, 86.79, 85.91, 83.08, 87.68, 86.43, 86.26, 86.29, 87.36, 90.39, 90.2, 91.05, 90.35, 89.92, 91.92, 94.18, 93.06, 90.59, 92.22, 92.78, 98.62, 97.05, 95.22, 93.03, 91.98, 92.8, 93.92, 94.82, 93.7, 93.03, 91.33, 90.15, 91.14, 90.55, 107.65, 107.43, 104.16, 105.72, 106.93, 104.88, 106.46, 107.47, 104.68, 111.63, 114.01, 111.82, 109.42, 110.41, 110.62, 109.52, 109.3, 115.3, 117.07, 118.61, 116.99, 117.89, 118.24, 120.61, 119.63, 119.39, 120.2, 118.9, 115.07, 117.82, 115.56, 112.24, 114.07, 113.93, 114.32, 118.82, 119.85, 135.18, 134.68, 133.21, 132.87, 135.31, 134.33, 137.64, 141.12, 144.53, 145.64, 147.87, 140.14, 144.6, 145.19, 132.08, 139.13, 136.97, 141.03, 139.3, 138.16, 139.19, 143.33, 138.84, 145.04, 144.28, 147.5, 144.38, 173.94, 176.88, 181.76, 183.07, 175.65, 187.59, 185.02, 182.28, 184.08, 177.23, 179.27, 169.59, 169.97, 167.44, 163.72, 168.23, 155.9, 158.91, 165.97, 167.67, 179.38, 181.89, 179.63, 189.94, 195.08, 198.63, 200.77, 202.99, 199.97, 204.01, 203.97, 193.37, 194.7, 192.29, 185.21, 190.45, 195.18, 197.22, 198.5, 198.53, 198.9, 197.36, 196.67, 193.56, 207.56, 219.5, 228.84, 222.48, 216.31, 217.26, 224.36, 229.27, 230.19, 227.7, 228.15, 223.98, 231.89, 229.14, 229.18, 231.75, 238.94, 250.48, 251.87, 241.05, 249.53, 282.98, 269.07, 271.13, 300.11, 310.01, 304.89, 321.45, 311.03, 314.66, 305.53, 314.82, 315.9, 324.85, 318.5, 329.09, 342.82, 332.7, 320.03, 325.83, 304.22, 305.2, 305.58, 273.05, 296.44, 300.77, 301.99, 286.61, 286.42, 298.27, 299.4, 300.07, 302.4, 290.83, 303.92, 320.14, 323.36, 297.34, 295.61, 276.35, 296.46, 312.2, 309.61, 315.43, 320.48, 358.29, 364.21, 367.99, 370.13, 365.51, 364.96, 365.92, 380.38, 375.21, 379.93, 385.18, 400.99, 418.08, 402, 380.13, 306.33, 343.47, 345.42, 337.44, 357.1, 382.48, 354.11, 359.77, 366.64, 358.45, 363.38, 356.55, 337.88, 321.05, 321.52, 344.34, 353.44, 358.44, 389.14, 375.83, 382.65, 374.31, 369.47, 392.62];
const RESULT = 419;
// Where we sold, as positions in PRICES. 18 February 2026 is the day we posted the 75% sale.
const FEB = 179;
const MARKS = [
  { at: 0, title: "June 2025", text: "Bought", side: "l" },
  { at: FEB, title: "February 2026", text: "75% sold above $300", side: "l" },
  { at: PRICES.length - 1, title: "June 2026", text: "Last shares sold", side: "r" },
];

// Plays the page for the 2026 goals reel: the line draws while the number climbs, then the results light up.
// Space bar or a click plays it again. The mouse pointer hides itself after a moment.
export default function Reel2026() {
  useEffect(() => {
    const page = document.getElementById("r26");
    const chart = document.getElementById("r26-chart");
    const cells = Array.from(document.querySelectorAll<HTMLElement>("#r26-flap b"));
    if (!page || !chart || cells.length !== 5) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, raf = 0, began = 0, progress = 0, idle = 0;
    let xs: number[] = [], ys: number[] = [];
    let clip: SVGRectElement, tip: SVGGElement, labels: HTMLElement[] = [];

    const layout = () => {
      w = chart.clientWidth;
      h = chart.clientHeight;
      const phone = window.innerWidth <= 700;
      const narrow = window.innerWidth <= 1000;
      const pad = parseFloat(getComputedStyle(document.getElementById("r26-top")!).paddingLeft);
      const base = h - (phone ? 6 : 22), top = phone ? 16 : h * 0.07;
      const lo = 40, hi = Math.max(...PRICES);
      xs = PRICES.map((_, i) => pad + (i / (PRICES.length - 1)) * (w - pad * 2));
      ys = PRICES.map((p) => base - ((p - lo) / (hi - lo)) * (base - top));
      const line = xs.map((x, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${ys[i].toFixed(1)}`).join("");
      const thick = Math.max(3, Math.min(7, w / 330));
      const leaders = MARKS.slice(1).map((m) => `<line x1="${xs[m.at]}" x2="${xs[m.at]}" y1="${ys[m.at]}" y2="${base}" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="3 6"/>`).join("");
      const dots = MARKS.slice(0, 2).map((m) => `<circle cx="${xs[m.at]}" cy="${ys[m.at]}" r="${thick * 1.7}" fill="#000A45" stroke="#F2A93B" stroke-width="${thick * 0.8}"/>`).join("");
      chart.innerHTML =
        `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="r26g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A93B" stop-opacity=".34"/><stop offset="1" stop-color="#F2A93B" stop-opacity="0"/></linearGradient>` +
        `<clipPath id="r26c"><rect x="0" y="-40" height="${h + 80}" width="0"/></clipPath></defs>` +
        `<g clip-path="url(#r26c)"><path d="${line}L${xs[xs.length - 1]} ${h}L${xs[0]} ${h}Z" fill="url(#r26g)"/>${leaders}` +
        `<path d="${line}" fill="none" stroke="#F2A93B" stroke-opacity=".18" stroke-width="${thick * 4}" stroke-linejoin="round" stroke-linecap="round"/>` +
        `<path d="${line}" fill="none" stroke="#F2A93B" stroke-width="${thick}" stroke-linejoin="round" stroke-linecap="round"/>${dots}</g>` +
        `<g id="r26t"><circle r="${thick * 2}" fill="none" stroke="#F2A93B" stroke-width="2">${still ? "" : `<animate attributeName="r" values="${thick * 2};${thick * 7}" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.8s" repeatCount="indefinite"/>`}</circle><circle r="${thick * 2}" fill="#fff"/><circle r="${thick * 1.2}" fill="#F2A93B"/></g></svg>` +
        MARKS.map((m) => `<div class="r26-mark ${m.side}"><strong>${m.title}</strong>${m.text}</div>`).join("");
      clip = chart.querySelector("#r26c rect")!;
      tip = chart.querySelector("#r26t")!;
      labels = Array.from(chart.querySelectorAll<HTMLElement>(".r26-mark"));
      MARKS.forEach((m, i) => {
        const el = labels[i], x = xs[m.at];
        if (i === 0) {
          el.style.left = `${x}px`;
          el.style.top = `${ys[0] - el.offsetHeight - thick * 4}px`;
        } else {
          // Sale labels sit under the line, beside their dotted drop line
          const left = m.side === "r" || narrow;
          el.style.left = `${left ? x - el.offsetWidth - 12 : x + 12}px`;
          el.style.top = `${base - el.offsetHeight - 6 - (phone && i === 2 ? 64 : 0)}px`;
          if (left) el.style.textAlign = "right";
        }
      });
      paint(progress);
    };

    const write = (n: number) => {
      const text = `+${String(n).padStart(3, "0")}%`;
      cells.forEach((cell, i) => {
        if (cell.textContent === text[i]) return;
        cell.textContent = text[i];
        cell.classList.remove("flip");
        void cell.offsetWidth;
        cell.classList.add("flip");
      });
    };

    const paint = (p: number) => {
      progress = p;
      const at = p * (PRICES.length - 1), i = Math.min(PRICES.length - 2, Math.floor(at)), f = at - i;
      const x = xs[i] + (xs[i + 1] - xs[i]) * f, y = ys[i] + (ys[i + 1] - ys[i]) * f;
      clip.setAttribute("width", String(p >= 1 ? w : x));
      tip.setAttribute("transform", `translate(${x} ${y})`);
      page.style.setProperty("--gx", `${x}px`);
      page.style.setProperty("--gy", `${y + chart.getBoundingClientRect().top - page.getBoundingClientRect().top}px`);
      labels.forEach((el, k) => el.classList.toggle("on", at >= MARKS[k].at - 0.01));
      page.classList.toggle("lit", p > 0.72);
      write(Math.round(RESULT * p));
    };

    const frame = (now: number) => {
      if (!began) began = now;
      const t = Math.min(1, (now - began) / 2800);
      paint(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    const play = () => {
      cancelAnimationFrame(raf);
      if (still) return paint(1);
      began = 0;
      paint(0);
      raf = requestAnimationFrame(frame);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      e.preventDefault();
      play();
    };
    const onMove = () => {
      page.classList.remove("idle");
      window.clearTimeout(idle);
      idle = window.setTimeout(() => page.classList.add("idle"), 1500);
    };

    layout();
    play();
    onMove();
    window.addEventListener("resize", layout);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onMove);
    page.addEventListener("click", play);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener("resize", layout);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
      page.removeEventListener("click", play);
    };
  }, []);
  return null;
}
