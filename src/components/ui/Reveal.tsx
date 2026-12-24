"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./Reveal.module.css";

/** Later items in long grids are already on screen; cap the stagger so none of them lag. */
const MAX_STAGGER_MS = 270;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Optional id, e.g. an in-page anchor target */
  id?: string;
  /** Stagger delay in ms */
  delay?: number;
  as?: "div" | "li" | "article" | "figure" | "section";
};

/**
 * Fades + slides content up when it scrolls into view.
 * Runs once, respects prefers-reduced-motion (content shows instantly).
 */
export function Reveal({ children, className, id, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  // A callback ref fits every tag that `as` allows; a ref object would need a cast for each of them.
  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={setRef}
      id={id}
      className={cn("reveal", styles.reveal, visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${Math.min(delay, MAX_STAGGER_MS)}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
