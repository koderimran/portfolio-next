import { PROCESS_COPY, type ProcessStep } from "@/data/shared/process";

/**
 * The numbered list of process steps. One markup for every place a process is shown: the service pages and the
 * package page use it alone, and `Process` (the home and Services pages) puts the service tabs above it. The steps
 * themselves are in src/data/shared/process.ts.
 */
export function ProcessSteps({
  steps,
  className,
  keyPrefix,
  live,
}: {
  steps: readonly ProcessStep[];
  /** Added to the list's own class, e.g. `mt-10`. */
  className?: string;
  /** Put in front of each item's key: with the service tabs the items are replaced, not updated, when the tab changes. */
  keyPrefix?: string;
  /** The list of the tabs is a polite live region, so a screen reader announces the new steps. */
  live?: boolean;
}) {
  return (
    <ol className={className ? `process-journey ${className}` : "process-journey"} aria-live={live ? "polite" : undefined}>
      {steps.map((step, index) => (
        <li key={keyPrefix ? `${keyPrefix}-${step.title}` : step.title} className="process-journey-step">
          <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div className="process-journey-copy">
            <h3 className="process-step-title">{step.title}</h3>
            <p>{step.text}</p>
          </div>
          <span className="process-journey-phase">{PROCESS_COPY.phase} {String(index + 1).padStart(2, "0")}</span>
        </li>
      ))}
    </ol>
  );
}
