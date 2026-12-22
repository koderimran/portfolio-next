import styles from "./Ambient.module.css";

// The layer box: fills the host, sits behind its content and takes no clicks.
const LAYER = "pointer-events-none absolute inset-0 -z-1";

/**
 * Slow, decorative background motion. The layers are aria-hidden and ignore pointer events.
 * Put them inside a host that is `relative isolate` and clips its overflow (`overflow-hidden`, or `overflow-y-clip` for
 * the full-bleed grid), so the layer can sit behind the content. The glow and grid rules, the phone limits and the
 * reduced-motion limits are in Ambient.module.css.
 */

/**
 * Soft light blobs that drift in opposite directions. "hero" also breathes a lime corner. "proof" is the Reviews
 * block: the blobs travel the other way, with no breathe. "package" is the home "Complete solution" band: the same
 * three blobs, spread over the middle of the band and faded out at its top and bottom edges so the band dissolves into
 * the sections around it. `soft` keeps the glows lighter in the light theme (the home hero, where they sit behind
 * the portrait).
 */
export function AmbientGlow({ variant = "hero", soft = false }: { variant?: "hero" | "proof" | "package"; soft?: boolean }) {
  const className = [LAYER, variant !== "hero" && styles[variant], soft && styles.soft].filter(Boolean).join(" ");
  return (
    <span className={className} aria-hidden="true">
      <span className={`${styles.glow} ${styles.a}`} />
      <span className={`${styles.glow} ${styles.b}`} />
      {variant !== "proof" && <span className={`${styles.glow} ${styles.c}`} />}
    </span>
  );
}

/** A faint grid that slides one cell per loop, fading out toward the edges. */
export function AmbientGrid() {
  return <span className={styles.grid} aria-hidden="true" />;
}
