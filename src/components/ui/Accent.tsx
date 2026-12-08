import type { ReactNode } from "react";

/** The green serif italic that picks out the last words of a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="accent-text font-serif font-medium italic">{children}</em>;
}
