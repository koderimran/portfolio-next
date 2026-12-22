import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ServiceCard.module.css";

/**
 * The surface of a service card: a soft gradient, the card border and shadow of each theme, and a hover transition on
 * border and shadow. It is a `Reveal` article, so it fades in when it scrolls into view. The home page uses it for the four
 * service cards and the Services page for the four stacked panels (which add their own size and spacing classes).
 */
export function ServiceCard({ children, className, id, delay }: { children: ReactNode; className?: string; id?: string; delay?: number }) {
  return (
    <Reveal as="article" id={id} delay={delay} className={cn(styles.card, className)}>
      {children}
    </Reveal>
  );
}
