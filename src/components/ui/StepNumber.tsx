import { cn } from "@/lib/utils";
import styles from "./StepNumber.module.css";

/**
 * The round-cornered square with a two-digit number ("01") that marks a step, a reason or an audience on the service and
 * package pages and in the process list. Decorative (`aria-hidden`): the list around it carries the order. `number` is
 * the 1-based position; the colours are the `--step-*` tokens of styles/theme.css.
 */
export function StepNumber({ number, className }: { number: number; className?: string }) {
  return (
    <span className={cn(styles.number, className)} aria-hidden="true">
      {String(number).padStart(2, "0")}
    </span>
  );
}
