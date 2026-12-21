import { PROCESS_COPY, type ProcessStep } from "@/data/shared/process";
import { StepNumber } from "@/components/ui/StepNumber";

/**
 * The numbered list of process steps. One markup for every place a process is shown: the service pages and the
 * package page use it alone, and `Process` (the home and Services pages) puts the service tabs above it. The steps
 * themselves are in src/data/shared/process.ts. A vertical line runs behind the number badges (the `before:` layer).
 * The number badge is the shared `StepNumber` component (components/ui/StepNumber.tsx); the service pages use it for their own lists too.
 */
export function ProcessSteps({
  steps,
  keyPrefix,
  live,
}: {
  steps: readonly ProcessStep[];
  /** Put in front of each item's key: with the service tabs the items are replaced, not updated, when the tab changes. */
  keyPrefix?: string;
  /** The list of the tabs is a polite live region, so a screen reader announces the new steps. */
  live?: boolean;
}) {
  return (
    <ol
      className="relative grid pt-[1.1rem] before:absolute before:top-[2.6rem] before:bottom-[2.6rem] before:left-[1.45rem] before:w-px before:bg-[linear-gradient(to_bottom,oklch(0.78_0.07_140),var(--border)_72%,transparent)] before:content-[''] max-sm:before:left-[1.27rem] dark:before:bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--signal)_72%,var(--border)),var(--border)_72%,transparent)]"
      aria-live={live ? "polite" : undefined}
    >
      {steps.map((step, index) => (
        <li
          key={keyPrefix ? `${keyPrefix}-${step.title}` : step.title}
          className="relative grid grid-cols-[2.65rem_minmax(0,1fr)] items-start gap-x-[0.9rem] border-b border-border/52 py-[1.2rem] last:[border-bottom:0] sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-x-[clamp(1rem,2.2vw,1.8rem)] sm:py-6 [&>*]:min-w-0"
        >
          <StepNumber number={index + 1} />
          <div className="min-w-0 pt-[0.15rem]">
            <h3 className="animate-[text-reveal-load_var(--dur-slow)_var(--ease-out)_both] font-display text-[clamp(1.08rem,1.8vw,1.35rem)] leading-[1.2] font-[750] tracking-[-0.035em] motion-reduce:animate-none motion-reduce:transition-none">{step.title}</h3>
            <p className="mt-[0.55rem] max-w-3xl text-[0.9rem] leading-[1.7] text-muted-foreground">{step.text}</p>
          </div>
          <span className="pt-[0.55rem] text-[0.62rem] font-extrabold tracking-[0.15em] whitespace-nowrap text-[oklch(0.42_0.07_145)] max-sm:hidden dark:text-muted-foreground">{PROCESS_COPY.phase} {String(index + 1).padStart(2, "0")}</span>
        </li>
      ))}
    </ol>
  );
}
