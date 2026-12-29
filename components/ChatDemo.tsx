"use client";

import { useEffect } from "react";

// Plays the chat demo on the homepage (content/chat-demo.html): pick a chat and its messages arrive one by one.
// Without JavaScript, or with reduced motion, every message simply shows.
export default function ChatDemo() {
  useEffect(() => {
    const root = document.getElementById("chat-demo");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panelOf = (tab: HTMLElement) => document.getElementById(tab.getAttribute("aria-controls") || "")!;
    let timers: number[] = [];

    const play = (panel: HTMLElement) => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
      const box = panel.querySelector<HTMLElement>(".cd-msgs")!;
      const items = Array.from(box.children) as HTMLElement[];
      items.forEach((el) => el.classList.toggle("wait", !reduce));
      box.scrollTop = 0;
      if (reduce) return;
      let at = 250;
      items.forEach((el) => {
        const isDay = el.classList.contains("cd-day");
        timers.push(
          window.setTimeout(() => {
            el.classList.remove("wait");
            box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
          }, at)
        );
        at += isDay ? 350 : 950 + Math.min(1100, (el.textContent || "").length * 6);
      });
    };

    const select = (tab: HTMLButtonElement, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panelOf(t).hidden = !on;
      });
      if (focus) tab.focus();
      play(panelOf(tab));
    };

    const onClick = (e: Event) => {
      const tab = (e.target as HTMLElement).closest<HTMLButtonElement>('[role="tab"]');
      if (tab) select(tab);
    };
    const onKey = (e: KeyboardEvent) => {
      const i = tabs.indexOf(e.target as HTMLButtonElement);
      if (i < 0) return;
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    };
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);

    // Start the first chat when the demo scrolls into view
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        const open = tabs.find((t) => t.getAttribute("aria-selected") === "true");
        if (open && !timers.length) play(panelOf(open));
      },
      { threshold: 0.35 }
    );
    io.observe(root.querySelector(".cd-stage")!);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      io.disconnect();
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
    };
  }, []);
  return null;
}
