import * as React from "react";
import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import styles from "./button.module.css";

/**
 * The one button of the site: a link or a `<button>` with a variant (how it looks) and a size (how big it is).
 *
 *   <Button href="/contact" variant="primary" size="lg" arrow="up-right">Book a call</Button>
 *   <Button variant="outline" onClick={close}>Close</Button>
 *   <Button variant="ghost" size="icon" aria-label="Menu"><Menu /></Button>
 *
 * Variants: `primary` (the one main call to action on a screen), `secondary` (the soft everyday button), `outline`,
 * `ghost` (no box until hover), `special` (the lime brand button), `destructive` and `link` (text only).
 * Sizes: `xs`, `sm`, `md` (default), `lg`, `xl`, the square `icon-sm`, `icon`, `icon-lg`, and `none` for a button that
 * brings its own padding and height.
 *
 * Colours are theme tokens. A filled variant reads its six values from `--btn-<variant>-*` in styles/theme.css (light
 * and dark), so this file has no `dark:` classes and no colour of its own; ghost and link use roles (`accent`,
 * `foreground`). The variants hand those values to the shared shell through five private custom properties
 * (`--btn-bg`, `--btn-fg`, `--btn-fill`, `--btn-fg-hover`, `--btn-shadow(-hover)`) and `--btn-bw`, the border width:
 * only `outline` draws a border, the others set 0 so the hover wipe covers the whole pill, and every size adds the
 * missing pixel back as padding, so all variants of one size are the same box.
 *
 * Motion (the signature of the site): on hover or keyboard focus a pill of the `--btn-fill` colour slides in from the left
 * behind the label, a press squeezes the button, and the `arrow` nudges. That motion of the filled variants is written
 * once in button.module.css (utilities would put about 1.5KB of class names on every button); hover applies only to
 * devices that can hover, so a tap never leaves a button stuck, and it stops with reduced motion.
 */

/* Everything every variant shares: shape, layout, the SVG rule and the disabled and loading looks. A disabled button
   (`disabled`, or `aria-disabled` on a link) loses its hover and its pointer whatever its variant; the filled variants
   also turn muted (button.module.css), `ghost` and `link` fade (PLAIN). */
const SHELL =
  "group/button relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-bold [&_svg]:size-4 data-[loading=true]:pointer-events-none disabled:pointer-events-none disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed";

/* The look the filled variants and `outline` share. The box takes its colours from the private properties; the shared
   defaults come first and a variant overrides what it needs (`cn` drops the earlier value). The motion is the one thing
   utilities do badly (a transition per property, a hover delay, the wipe layer), so it is `.filled` in button.module.css:
   colour, border and shadow change on hover and keyboard focus, and a pill of `--btn-fill` slides in from the left. */
const FILLED = `${styles.filled} [--btn-bw:1px] [--btn-border:transparent] [--btn-border-hover:var(--btn-fill)] [--btn-shadow:none] [--btn-shadow-hover:none] border-(length:--btn-bw) border-(--btn-border) bg-(--btn-bg) text-(--btn-fg) no-underline shadow-(--btn-shadow)`;

/* `ghost` and `link` have no box to wipe: a plain colour change on hover, and a faded look when disabled. */
const PLAIN = "[--btn-bw:0px] bg-transparent text-foreground disabled:opacity-50 aria-disabled:opacity-50";

const buttonCva = cva(SHELL, {
  variants: {
    variant: {
      /* The one main call to action. Ink in the light theme, lime in the dark theme; fills with lime or off-white. */
      primary: [
        FILLED,
        "[--btn-bw:0px] [--btn-bg:var(--btn-primary-bg)] [--btn-fg:var(--btn-primary-fg)] [--btn-fill:var(--btn-primary-fill)] [--btn-fg-hover:var(--btn-primary-fg-hover)] [--btn-shadow:var(--btn-primary-shadow)] [--btn-shadow-hover:var(--btn-primary-shadow-hover)]",
      ],
      /* The soft everyday button, so it reads as second to `primary`: the `secondary` role (pale sage) in the light theme, off-white
         in the dark theme; fills with lime. */
      secondary: [
        FILLED,
        "[--btn-bw:0px] [--btn-bg:var(--btn-secondary-bg)] [--btn-fg:var(--btn-secondary-fg)] [--btn-fill:var(--btn-secondary-fill)] [--btn-fg-hover:var(--btn-secondary-fg-hover)] [--btn-shadow:var(--btn-secondary-shadow)] [--btn-shadow-hover:var(--btn-secondary-shadow-hover)]",
      ],
      /* A line on the card; the muted colour wipes in. */
      outline: [
        FILLED,
        "[--btn-bg:var(--btn-outline-bg)] [--btn-fg:var(--btn-outline-fg)] [--btn-border:var(--btn-outline-line)] [--btn-border-hover:var(--btn-outline-line-hover)] [--btn-fill:var(--btn-outline-fill)] [--btn-fg-hover:var(--btn-outline-fg-hover)] [--btn-shadow-hover:var(--btn-outline-shadow-hover)]",
      ],
      /* No box until the pointer arrives: the accent colour washes in. For toolbars and icon buttons. */
      ghost: [PLAIN, "transition-colors hover:bg-accent hover:text-accent-foreground"],
      /* The lime brand button, lime in both themes (for deep green surfaces and a highlight on the page). */
      special: [
        FILLED,
        "[--btn-bw:0px] [--btn-bg:var(--btn-special-bg)] [--btn-fg:var(--btn-special-fg)] [--btn-fill:var(--btn-special-fill)] [--btn-fg-hover:var(--btn-special-fg-hover)] [--btn-shadow:var(--btn-special-shadow)] [--btn-shadow-hover:var(--btn-special-shadow-hover)]",
      ],
      /* For an action that deletes or cannot be undone. */
      destructive: [
        FILLED,
        "[--btn-bw:0px] [--btn-bg:var(--btn-destructive-bg)] [--btn-fg:var(--btn-destructive-fg)] [--btn-fill:var(--btn-destructive-fill)] [--btn-fg-hover:var(--btn-destructive-fg-hover)] [--btn-shadow:var(--btn-destructive-shadow)] [--btn-shadow-hover:var(--btn-destructive-shadow-hover)]",
      ],
      /* Text with an underline that opens up on hover, like `link-arrow`; no box, so the size only sets the text. */
      link: [
        PLAIN,
        "underline underline-offset-4 transition-[color,text-underline-offset] motion-fast hover:text-[color-mix(in_oklab,var(--foreground)_70%,var(--ring))] hover:underline-offset-[7px] motion-reduce:transition-none",
      ],
    },
    /* Height comes from min-height so a row of buttons lines up, and a label that wraps grows the button. Side padding is
       about 0.55 of the height (a pill needs more than its end radius of air beside the label), and every size adds the
       pixel `--btn-bw` takes away. Sizes under 44px grow to a 44px touch target on touch screens. */
    size: {
      xs: "min-h-8 gap-1.5 px-[calc(0.875rem+1px-var(--btn-bw))] py-[calc(1px-var(--btn-bw))] text-xs pointer-coarse:min-h-11",
      sm: "min-h-10 px-[calc(1.25rem+1px-var(--btn-bw))] py-[calc(1px-var(--btn-bw))] text-sm pointer-coarse:min-h-11",
      md: "min-h-11 px-[calc(1.5rem+1px-var(--btn-bw))] py-[calc(1px-var(--btn-bw))] text-sm",
      lg: "min-h-12 px-[calc(1.75rem+1px-var(--btn-bw))] py-[calc(1px-var(--btn-bw))] text-[0.9375rem]/5",
      xl: "min-h-14 px-[calc(2rem+1px-var(--btn-bw))] py-[calc(1px-var(--btn-bw))] text-base",
      "icon-sm": "size-8 p-0 text-sm whitespace-nowrap [&_svg]:shrink-0 [&_svg]:pointer-events-none",
      icon: "size-9 p-0 text-sm whitespace-nowrap [&_svg]:shrink-0 [&_svg]:pointer-events-none",
      "icon-lg": "size-11 p-0 text-sm whitespace-nowrap [&_svg]:shrink-0 [&_svg]:pointer-events-none",
      none: "",
    },
  },
  compoundVariants: [{ variant: "link", class: "min-h-0 rounded-md p-0" }],
  defaultVariants: { variant: "primary", size: "md" },
});

/** The classes of a button, for something that is not a `<Button>` (a link component of your own, say). */
export const buttonVariants = (options?: Parameters<typeof buttonCva>[0]) => cn(buttonCva(options));

/* The arrow after a label. It is the site's nudging arrow: on hover of the button it moves along its own direction
   (not with reduced motion). It is a direct child of the button, so a page can still size or hide it from the parent. */
const ARROW_RIGHT =
  "flex-none transition-transform motion-out motion-safe:group-hover/button:translate-x-[3px]";
const ARROW_UP_RIGHT =
  "flex-none transition-transform motion-out motion-safe:group-hover/button:translate-x-[2px] motion-safe:group-hover/button:-translate-y-[2px]";

/* The loading spinner: a ring with one open side. Slower with reduced motion, not stopped, so it still shows activity. */
const SPINNER =
  "size-[1em] animate-[spin_800ms_linear_infinite] rounded-full border-2 border-current border-r-transparent motion-reduce:animate-[spin_2400ms_linear_infinite]";

type ButtonArrow = "right" | "up-right";

type SharedProps = VariantProps<typeof buttonCva> & {
  /** Style the one child element (a router link of your own) instead of rendering a button or a link. `arrow` and `loading` do not apply. */
  asChild?: boolean;
  /** Shows a spinner and ignores clicks while something is happening. */
  loading?: boolean;
  /** The nudging arrow after the label: `right` to go somewhere, `up-right` to open a page or leave. */
  arrow?: ButtonArrow;
};

export type ButtonProps =
  | (SharedProps & React.ComponentProps<"button"> & { href?: undefined })
  | (SharedProps & Omit<React.ComponentProps<"a">, "href"> & { href: string; disabled?: boolean });

function Content({ loading, arrow, children }: { loading?: boolean; arrow?: ButtonArrow; children: React.ReactNode }) {
  const Arrow = arrow === "up-right" ? ArrowUpRight : ArrowRight;
  return (
    <>
      {loading && <span className={SPINNER} aria-hidden="true" />}
      {children}
      {arrow && <Arrow className={arrow === "up-right" ? ARROW_UP_RIGHT : ARROW_RIGHT} aria-hidden="true" />}
    </>
  );
}

/**
 * With `href` the button is a link: a router `<Link>` for a page of the site (`/...`) and a plain `<a>` for everything else
 * (`#section`, `mailto:`, `tel:`, another site). Without it, a `<button>`.
 */
export function Button(props: ButtonProps) {
  const { variant, size, className, asChild, loading, arrow, children, ...rest } = props;
  const classes = cn(buttonCva({ variant, size }), className);
  const state = { "data-slot": "button", "data-loading": loading ? "true" : undefined, "aria-busy": loading ? true : undefined } as const;

  if (asChild) {
    return (
      <Slot className={classes} {...state} {...(rest as unknown as React.HTMLAttributes<HTMLElement>)}>
        {children}
      </Slot>
    );
  }

  const content = (
    <Content loading={loading} arrow={arrow}>
      {children}
    </Content>
  );

  if (props.href !== undefined) {
    const { href, disabled, onClick, ...anchor } = rest as unknown as Omit<React.ComponentProps<"a">, "href"> & {
      href: string;
      disabled?: boolean;
    };
    const linkProps = {
      ...anchor,
      ...state,
      className: classes,
      // A link has no `disabled`: it is marked, taken out of the tab order and its click is cancelled.
      "aria-disabled": disabled ? true : anchor["aria-disabled"],
      tabIndex: disabled ? -1 : anchor.tabIndex,
      onClick: disabled
        ? (event: React.MouseEvent<HTMLAnchorElement>) => event.preventDefault()
        : onClick,
    };
    // `//host/path` is another site, not a page of this one.
    if (href.startsWith("/") && !href.startsWith("//")) {
      return (
        <Link href={href} {...linkProps}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} {...linkProps}>
        {content}
      </a>
    );
  }

  return (
    // A `<button>` inside a form submits it by default; a Button says so with `type="submit"`.
    <button type="button" className={classes} {...state} {...(rest as unknown as React.ComponentProps<"button">)}>
      {content}
    </button>
  );
}
