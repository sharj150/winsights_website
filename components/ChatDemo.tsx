"use client";

import { useEffect } from "react";

// Plays the chats on the homepage (lib/chat-demo.ts). Messages arrive one by one, and an arrow from the
// explanation points at the message it's about. Clicking a message shows what it means.
// Without JavaScript, or with reduced motion, every message simply shows.
export default function ChatDemo() {
  useEffect(() => {
    const root = document.getElementById("chat-demo");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stacked = window.matchMedia("(max-width: 760px)");
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panelOf = (tab: HTMLElement) => document.getElementById(tab.getAttribute("aria-controls") || "")!;
    const openPanel = () => panelOf(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
    const find = <T extends Element = HTMLElement>(panel: HTMLElement, sel: string) => panel.querySelector<T>(sel)!;
    const messages = (panel: HTMLElement) => Array.from(panel.querySelectorAll<HTMLButtonElement>(".cd-msg"));

    let timer = 0;
    let started = false;
    let queue: HTMLElement[] = []; // still to arrive in the open chat
    let frame = 0;

    // A quick scroll. The browser's own smooth scroll is too slow for the arrow to keep up.
    const glide = (box: HTMLElement, top: number) => {
      cancelAnimationFrame(frame);
      const from = box.scrollTop;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 140));
        box.scrollTop = from + (top - from) * t * (2 - t);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    // The Pause / Play / Replay button
    const label = (panel: HTMLElement) => {
      const btn = find(panel, "[data-play]");
      btn.hidden = reduce;
      btn.textContent = timer ? "Pause" : queue.length ? "Play" : "Replay";
    };

    // Lines the explanation up with its message and draws the arrow between them
    const place = (panel: HTMLElement) => {
      const msg = find(panel, '.cd-msg[aria-pressed="true"]');
      if (!msg || panel.hidden || stacked.matches) return;
      const why = find(panel, ".cd-why");
      const p = panel.getBoundingClientRect();
      const box = find(panel, ".cd-msgs").getBoundingClientRect();
      const m = msg.getBoundingClientRect();
      const top = Math.max(m.top, box.top);
      const bottom = Math.min(m.bottom, box.bottom);
      const seen = bottom - top > 14;
      find<SVGElement>(panel, ".cd-arrow").style.opacity = seen ? "1" : "0";
      if (!seen) return;
      const side = find(panel, ".cd-side").getBoundingClientRect();
      const y = (top + bottom) / 2;
      const room = Math.max(0, side.height - why.offsetHeight);
      const shift = Math.round(Math.min(room, Math.max(0, y - side.top - 30)));
      why.style.transform = `translateY(${shift}px)`;
      const x1 = side.left - p.left - 8;
      const y1 = side.top - p.top + shift + 30;
      const x2 = m.right - p.left + 5;
      const y2 = y - p.top;
      const lift = Math.abs(y1 - y2) < 24 ? 22 : 0; // a gentle curve when the two are level
      const mid = (x1 + x2) / 2;
      const a = Math.atan2(lift, mid - 6 - x2);
      const wing = (t: number) => `${x2 + 13 * Math.cos(t)} ${y2 - 13 * Math.sin(t)}`;
      find(panel, ".cd-line").setAttribute("d", `M${x1} ${y1}C${mid + 6} ${y1 - lift} ${mid - 6} ${y2 - lift} ${x2 + 3} ${y2}`);
      find(panel, ".cd-tip").setAttribute("d", `M${wing(a + 0.52)}L${x2} ${y2}L${wing(a - 0.52)}`);
    };

    // Shows what a message means
    const explain = (panel: HTMLElement, msg: HTMLButtonElement, byHand: boolean) => {
      messages(panel).forEach((el) => {
        el.setAttribute("aria-pressed", String(el === msg));
        el.tabIndex = el === msg ? 0 : -1;
      });
      const why = find(panel, ".cd-why");
      if (byHand) why.setAttribute("aria-live", "polite");
      else why.removeAttribute("aria-live");
      find(panel, ".cd-t").innerHTML = msg.dataset.title || "";
      find(panel, ".cd-p").innerHTML = msg.dataset.means || "";
      const jumps = find(panel, ".cd-jump");
      jumps.querySelectorAll<HTMLElement>("[data-jump]").forEach((c) => {
        const on = c.dataset.jump === msg.dataset.story;
        if (on && c.getAttribute("aria-pressed") !== "true") jumps.scrollTo({ left: c.offsetLeft - jumps.offsetLeft - 24, behavior: "smooth" });
        c.setAttribute("aria-pressed", String(on));
      });
      place(panel);
    };

    const stop = () => {
      window.clearTimeout(timer);
      timer = 0;
      cancelAnimationFrame(frame);
    };

    const next = (panel: HTMLElement) => {
      timer = 0;
      const el = queue.shift();
      if (!el) return label(panel);
      el.classList.remove("wait");
      const box = find(panel, ".cd-msgs");
      const isMsg = el.classList.contains("cd-msg");
      if (isMsg) {
        // Keep the newest message in view, from its first line
        glide(box, Math.min(box.scrollHeight - box.clientHeight, el.offsetTop - 44));
        explain(panel, el as HTMLButtonElement, false);
      }
      const words = (el.textContent || "").length + (el.dataset.means || "").length;
      timer = window.setTimeout(() => next(panel), isMsg ? 650 + Math.min(850, words * 3) : 90);
      label(panel);
    };

    // Plays the open chat from one of its trades. Everything before it is already there.
    const play = (panel: HTMLElement, story = 0) => {
      stop();
      started = true;
      const box = find(panel, ".cd-msgs");
      const items = Array.from(box.children) as HTMLElement[];
      const from = items.findIndex((el) => el.classList.contains("cd-sep") && el.dataset.story === String(story));
      items.forEach((el, i) => el.classList.toggle("wait", !reduce && i >= from));
      queue = reduce ? [] : items.slice(from);
      if (reduce) {
        box.scrollTop = Math.max(0, items[from].offsetTop - 10);
        explain(panel, items.slice(from).find((el) => el.classList.contains("cd-msg")) as HTMLButtonElement, false);
        return label(panel);
      }
      box.scrollTop = box.scrollHeight;
      next(panel);
    };

    // A click stops the playback and brings in the rest, so nothing moves while you read
    const pick = (panel: HTMLElement, msg: HTMLButtonElement) => {
      stop();
      started = true;
      queue.forEach((el) => el.classList.remove("wait"));
      queue = [];
      explain(panel, msg, true);
      label(panel);
    };

    const select = (tab: HTMLButtonElement, focus = false, story = 0) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panelOf(t).hidden = !on;
      });
      if (focus) tab.focus();
      play(panelOf(tab), story);
    };

    // "See the messages" links elsewhere on the page, e.g. data-chat="stocks:2"
    const onLink = (e: Event) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>("[data-chat]");
      if (!link) return;
      const [id, story] = link.dataset.chat!.split(":");
      const tab = tabs.find((t) => t.id === `cd-tab-${id}`);
      if (tab) select(tab, false, Number(story));
    };

    const onClick = (e: Event) => {
      const el = e.target as HTMLElement;
      const panel = openPanel();
      const tab = el.closest<HTMLButtonElement>('[role="tab"]');
      const msg = el.closest<HTMLButtonElement>(".cd-msg");
      const jump = el.closest<HTMLElement>("[data-jump]");
      if (tab) select(tab);
      else if (msg) pick(panel, msg);
      else if (jump) play(panel, Number(jump.dataset.jump));
      else if (el.closest("[data-play]")) {
        if (timer) {
          stop();
          label(panel);
        } else if (queue.length) next(panel);
        else play(panel);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const i = tabs.indexOf(e.target as HTMLButtonElement);
      if (i >= 0) {
        e.preventDefault();
        return select(tabs[(i + step + tabs.length) % tabs.length], true);
      }
      const panel = openPanel();
      const list = messages(panel);
      const at = list.indexOf(e.target as HTMLButtonElement);
      if (at < 0) return;
      e.preventDefault();
      const to = list[Math.max(0, Math.min(list.length - 1, at + step))];
      pick(panel, to);
      to.focus();
    };

    const redraw = () => place(openPanel());
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    document.addEventListener("click", onLink);
    root.addEventListener("scroll", redraw, true); // the message lists scroll, and scroll events don't bubble
    window.addEventListener("resize", redraw);
    document.fonts?.ready.then(redraw);

    // Start the first chat when it scrolls into view
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        if (!started) play(openPanel());
      },
      { threshold: 0.35 }
    );
    io.observe(root.querySelector(".cd-stage")!);

    return () => {
      stop();
      io.disconnect();
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onLink);
      root.removeEventListener("scroll", redraw, true);
      window.removeEventListener("resize", redraw);
    };
  }, []);
  return null;
}
