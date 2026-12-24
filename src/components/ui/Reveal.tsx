"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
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
export function Reveal({ children, className, id, delay = 0, as = "div" }: RevealProps) {
  const Tag: ElementType = as;
  const ref = useRef<HTMLElement | null>(null);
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
      ref={ref}
      id={id}
      className={cn("reveal", styles.reveal, visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${Math.min(delay, MAX_STAGGER_MS)}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
