import { FAQS } from "@/data/shared/faq";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The visible FAQ. Home and About use the shared FAQS; a page with its own questions passes `items`.
 * Numbered editorial rows: the row is a `details`, so open and closed need no script. The row is the `group`: the
 * number, the question and the "+" read its `open` state (`group-open:`) and its question row's hover (`group-hover/q:`).
 * Light theme is the base; `dark:` carries the dark values. The number's hover colour applies only while the row is closed
 * (`not-group-open:`), so an open row keeps its own colour when the pointer is over it.
 */
export function Faq({ items = FAQS }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <Reveal className="rule-t rule-b mt-10 overflow-hidden py-[0.45rem]">
      {items.map((f, index) => (
        <details key={f.q} className="group rule-b last:[border-bottom:0]">
          <summary className="group/q grid min-h-[4.9rem] cursor-pointer list-none grid-cols-[1.5rem_minmax(0,1fr)_2rem] items-center gap-[0.55rem] px-1 py-[1.15rem] min-[380px]:grid-cols-[1.8rem_minmax(0,1fr)_2.25rem] min-[380px]:gap-[0.65rem] sm:min-h-[5.5rem] sm:gap-4 md:grid-cols-[3.25rem_minmax(0,1fr)_2.5rem] [&::-webkit-details-marker]:hidden">
            <span
              className="font-display text-[0.9rem] font-extrabold tracking-[-0.025em] text-muted-foreground transition-[color] motion-fast motion-reduce:transition-none not-group-open:group-hover/q:text-[color-mix(in_oklab,var(--signal)_72%,var(--foreground))] group-open:text-[oklch(0.42_0.07_145)] dark:group-open:text-[color-mix(in_oklab,var(--signal)_72%,var(--foreground))]"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-[clamp(1rem,1.55vw,1.2rem)] font-bold leading-[1.35] tracking-[-0.025em] transition-[color] motion-fast motion-reduce:transition-none group-hover/q:text-foreground group-open:text-foreground">
              {f.q}
            </span>
            <span
              className="grid size-8 place-items-center min-[380px]:size-9 justify-self-end rounded-full border border-border text-[1.35rem] leading-none text-muted-foreground transition-[rotate,color,background-color,border-color] motion-fast motion-reduce:transition-none group-open:rotate-45 group-open:border-[oklch(0.82_0.055_140)] group-open:bg-accent group-open:text-[oklch(0.29_0.045_150)] dark:group-open:border-signal dark:group-open:bg-signal dark:group-open:text-signal-foreground"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <div className="grid grid-cols-[1.5rem_minmax(0,1fr)_2rem] gap-[0.55rem] px-1 pb-[1.6rem] min-[380px]:grid-cols-[1.8rem_minmax(0,1fr)_2.25rem] min-[380px]:gap-[0.65rem] sm:gap-4 md:grid-cols-[3.25rem_minmax(0,1fr)_2.5rem]">
            <p className="col-start-2 max-w-[52rem] text-[0.92rem] leading-[1.8] text-muted-foreground group-open:animate-[text-reveal-load_var(--dur-slow)_var(--ease-out)_both] group-open:motion-reduce:animate-none group-open:motion-reduce:transition-none">{f.a}</p>
          </div>
        </details>
      ))}
    </Reveal>
  );
}
