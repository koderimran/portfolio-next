"use client";

import { useEffect, useRef, useState } from "react";

/** One word of the row: a plain string is a tool or platform, `{ k, v }` is a figure (`k` the number, `v` what it counts). */
export type MarqueeItem = string | { readonly k: string; readonly v: string };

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
/** Time constants in ms (smaller is quicker): slowing to a stop on hover or pause, picking the pace up again, and a flick losing its momentum. */
const STOP_MS = 260;
const GO_MS = 520;
const FLING_MS = 700;
/** The fastest a flick can send the row, in px/s. */
const MAX_FLING = 3200;

/** "server": one copy, still (what the server sends). "live": three copies, moving. "static": one copy as a wrapped list, for people who asked for less motion. */
type Mode = "server" | "live" | "static";

const smooth = (t: number) => t * t * (3 - 2 * t);
const keyOf = (item: MarqueeItem) => (typeof item === "string" ? item : `${item.k} ${item.v}`);

/**
 * A row of the tools and platforms Imran works with, and the figures that back them (HOME.marquee in
 * src/data/pages/home.ts), drifting across the window. The word in the middle is large, bold and sharp; going out to
 * either side each word gets smaller, blurrier and fainter until it has blended into the background (the CSS mask in
 * `.skills-marquee` finishes the fade). The size, blur and fade are set from each word's distance to the middle on
 * every frame, which CSS alone cannot do for a row that is moving.
 *
 * Moving: the row eases to a stop while the mouse is over it or after the pause button, and eases back up to speed. A
 * mouse or a finger can drag it either way and let go to fling it; it then settles back to its own pace. It stops
 * while it is off screen and while the tab is hidden. With prefers-reduced-motion it is a still, wrapped list. Only
 * the first copy is read by screen readers, and the pause button is there for anyone who cannot or does not want to
 * use the mouse (moving content that starts by itself needs a way to stop it).
 */
export function SkillsMarquee({
  items,
  label,
  pauseLabel,
  playLabel,
}: {
  items: readonly MarqueeItem[];
  label: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const [mode, setMode] = useState<Mode>("server");
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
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
    // Position along the loop, and speed along it in px/s (positive: the row moves left).
    let offset = 0;
    let velocity = SPEED;
    let dirty = true;
    let raf = 0;
    let last = 0;
    let hovering = false;
    let onScreen = true;
    // Dragging
    let dragging = false;
    let dragId = -1;
    let dragX = 0;
    let dragT = 0;

    // Positions come from layout (offsetLeft/offsetWidth), which transforms do not change, so they are read only when the size changes.
    const measure = () => {
      width = win.clientWidth;
      loop = Math.max(1, words[items.length].offsetLeft - words[0].offsetLeft);
      centers = words.map((word) => word.offsetLeft + word.offsetWidth / 2);
      base = width / 2 - centers[items.length];
    };

    const draw = () => {
      offset = ((offset % loop) + loop) % loop;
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
      dirty = false;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (!dragging) {
        const still = pausedRef.current || hovering;
        const target = still ? 0 : SPEED;
        // Past its own pace (after a flick) the row loses momentum slowly; otherwise it eases to the target.
        const tau = still ? STOP_MS : Math.abs(velocity) > SPEED ? FLING_MS : GO_MS;
        velocity += (target - velocity) * (1 - Math.exp(-dt / tau));
        if (still && Math.abs(velocity) < 0.05) velocity = 0;
        if (velocity !== 0) {
          offset += (velocity * dt) / 1000;
          dirty = true;
        }
      }
      if (dirty) draw();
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
      if (e.pointerType === "mouse") hovering = true;
    };
    const leave = () => {
      hovering = false;
    };
    // Drag: the row follows the pointer; the speed of the last moments becomes the momentum on release.
    const down = (e: PointerEvent) => {
      if (dragging || (e.pointerType === "mouse" && e.button !== 0)) return;
      dragging = true;
      dragId = e.pointerId;
      dragX = e.clientX;
      dragT = e.timeStamp;
      velocity = 0;
      win.setPointerCapture(e.pointerId);
      win.dataset.dragging = "true";
    };
    const move = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== dragId) return;
      const dx = e.clientX - dragX;
      const dtMs = Math.max(1, e.timeStamp - dragT);
      offset -= dx;
      velocity = velocity * 0.6 + ((-dx / dtMs) * 1000) * 0.4;
      dragX = e.clientX;
      dragT = e.timeStamp;
      dirty = true;
    };
    const release = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== dragId) return;
      dragging = false;
      delete win.dataset.dragging;
      // If the pointer rested before it was let go there is no momentum to keep.
      if (e.timeStamp - dragT > 90) velocity = 0;
      velocity = Math.max(-MAX_FLING, Math.min(MAX_FLING, velocity));
    };
    win.addEventListener("pointerenter", enter);
    win.addEventListener("pointerleave", leave);
    win.addEventListener("pointerdown", down);
    win.addEventListener("pointermove", move);
    win.addEventListener("pointerup", release);
    win.addEventListener("pointercancel", release);

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      win.removeEventListener("pointerenter", enter);
      win.removeEventListener("pointerleave", leave);
      win.removeEventListener("pointerdown", down);
      win.removeEventListener("pointermove", move);
      win.removeEventListener("pointerup", release);
      win.removeEventListener("pointercancel", release);
      delete win.dataset.dragging;
      // Hand the words back to the stylesheet (a still list when the mode changes).
      track.style.transform = "";
      for (const word of words) word.removeAttribute("style");
    };
  }, [mode, items]);

  const copies = mode === "live" ? COPIES : 1;
  return (
    <div className="skills-marquee-wrap">
      <div ref={windowRef} className="skills-marquee" data-mode={mode}>
        <ul ref={trackRef} className="skills-marquee-track" aria-label={label}>
          {Array.from({ length: copies }, (_, copy) =>
            items.map((item) => (
              <li
                key={`${copy}-${keyOf(item)}`}
                className={typeof item === "string" ? "skills-marquee-word" : "skills-marquee-word skills-marquee-stat"}
                aria-hidden={copy > 0 ? true : undefined}
              >
                {typeof item === "string" ? (
                  item
                ) : (
                  <>
                    <span className="skills-marquee-figure accent-text">{item.k}</span>{" "}
                    <span className="skills-marquee-caption">{item.v}</span>
                  </>
                )}
              </li>
            )),
          )}
        </ul>
      </div>
      {mode === "live" && (
        <button
          type="button"
          className="skills-marquee-pause"
          aria-label={paused ? playLabel : pauseLabel}
          onClick={() => {
            pausedRef.current = !paused;
            setPaused(!paused);
          }}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4.5 2.5v11l9-5.5z" /> : <path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
