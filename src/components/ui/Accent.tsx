import type { ReactNode } from "react";

/**
 * The green serif italic that picks out the last words of a heading. `inlineBlock` keeps the words together on one
 * line (the service pages use it).
 */
export function Accent({ children, inlineBlock = false }: { children: ReactNode; inlineBlock?: boolean }) {
  return (
    <em className={inlineBlock ? "accent-text inline-block font-serif font-medium italic" : "accent-text font-serif font-medium italic"}>
      {children}
    </em>
  );
}
