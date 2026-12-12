"use client";

import { useEffect, useRef, useState } from "react";

/** How fast the row drifts to the left, in pixels per second. */
const SPEED = 55;
/** Words this close to the middle (share of the half-width) stay fully sharp. */
const PLATEAU = 0.12;
/** What a word looks like at the edge of the window: scale, blur in px and opacity. In the middle it is 1, 0 and 1. */
const EDGE_SCALE = 0.46;
const EDGE_BLUR = 7;
const EDGE_OPACITY = 0.06;
/** The row is repeated so the loop never shows a gap: the middle copy is the one on screen at the start. */
const COPIES = 3;

/** "server": one copy, still (what the server sends). "live": three copies, moving. "static": one copy as a wrapped list, for people who asked for less motion. */
type Mode = "server" | "live" | "static";

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * A row of the tools and platforms Imran works with (HOME.skills in src/data/pages/home.ts) that drifts across the
 * window. The word in the middle is large, bold and sharp; going out to either side each word gets smaller, blurrier and
 * fainter until it has blended into the background (the CSS mask in `.skills-marquee` finishes the fade). The size,
 * blur and fade are set from each word's distance to the middle on every frame, which CSS alone cannot do for a row
 * that is moving. It stops while it is off screen, while the tab is hidden and while the mouse is over it. With
 * prefers-reduced-motion it is a still, wrapped list. Only the first copy is read by screen readers.
 */
export function SkillsMarquee({ items, label }: { items: readonly string[]; label: string }) {
  const [mode, setMode] = useState<Mode>("server");
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  // The mode is only known in the browser: a moving row, or a still list when the person asked for less motion.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMode(query.matches ? "static" : "live");
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (mode !== "live") return;
    const win = windowRef.current;
    const track = trackRef.current;
    if (!win || !track) return;

    const words = Array.from(track.children) as HTMLElement[];
    const hidden = words.map(() => false);
    let width = 0;
    let loop = 1;
    let base = 0;
    let centers: number[] = [];
    let offset = 0;
    let raf = 0;
    let last = 0;
    let paused = false;
    let onScreen = true;

    // Positions come from layout (offsetLeft/offsetWidth), which transforms do not change, so they are read only when the size changes.
    const measure = () => {
      width = win.clientWidth;
      loop = Math.max(1, words[items.length].offsetLeft - words[0].offsetLeft);
      centers = words.map((word) => word.offsetLeft + word.offsetWidth / 2);
      base = width / 2 - centers[items.length];
    };

    const draw = () => {
      const x = base - offset;
      track.style.transform = `translate3d(${x}px,0,0)`;
      const half = width / 2;
      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        // 0 in the middle of the window, 1 at its edge.
        const d = Math.abs(centers[i] + x - half) / half;
        if (d > 1.15) {
          if (!hidden[i]) {
            word.style.opacity = "0";
            hidden[i] = true;
          }
          continue;
        }
        hidden[i] = false;
        const focus = 1 - smooth(Math.min(1, Math.max(0, (d - PLATEAU) / (1 - PLATEAU))));
        word.style.opacity = String(EDGE_OPACITY + (1 - EDGE_OPACITY) * focus);
        word.style.transform = `scale(${EDGE_SCALE + (1 - EDGE_SCALE) * focus})`;
        word.style.filter = focus > 0.98 ? "" : `blur(${(1 - focus) * EDGE_BLUR}px)`;
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (paused) return;
      offset = (offset + (SPEED * dt) / 1000) % loop;
      draw();
    };
    const start = () => {
      if (raf || !onScreen || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    measure();
    draw();
    start();

    const resize = new ResizeObserver(() => {
      measure();
      draw();
    });
    resize.observe(win);
    resize.observe(track); // the track changes width when the web font arrives
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(win);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") paused = true;
    };
    const leave = () => {
      paused = false;
      last = 0;
    };
    win.addEventListener("pointerenter", enter);
    win.addEventListener("pointerleave", leave);

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      win.removeEventListener("pointerenter", enter);
      win.removeEventListener("pointerleave", leave);
      // Hand the words back to the stylesheet (a still list when the mode changes).
      track.style.transform = "";
      for (const word of words) word.removeAttribute("style");
    };
  }, [mode, items]);

  const copies = mode === "live" ? COPIES : 1;
  return (
    <div ref={windowRef} className="skills-marquee" data-mode={mode}>
      <ul ref={trackRef} className="skills-marquee-track" aria-label={label}>
        {Array.from({ length: copies }, (_, copy) =>
          items.map((name) => (
            <li key={`${copy}-${name}`} className="skills-marquee-word" aria-hidden={copy > 0 ? true : undefined}>
              {name}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
