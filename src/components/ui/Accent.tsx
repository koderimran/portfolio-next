import type { ReactNode } from "react";

/**
 * The green serif italic that picks out the last words of a heading. `inlineBlock` keeps the words together on one
 * line (the service pages use it).
 */
export function Accent({ children, inlineBlock = false }: { children: ReactNode; inlineBlock?: boolean }) {
  return (
    <em className={inlineBlock ? "inline-block font-serif font-medium italic text-emphasis" : "font-serif font-medium italic text-emphasis"}>
      {children}
    </em>
  );
}
