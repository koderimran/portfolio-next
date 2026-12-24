"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/layout/ThemeProvider";
import { LOGO } from "@/config/site";
import { NAV } from "@/config/navigation";
import { BOOK_CALL, HEADER } from "@/data/shared/common";
import { cn } from "@/lib/utils";
import styles from "./Header.module.css";

/** The id of the phone menu, so the menu button can point at it (`aria-controls`). */
const MENU_ID = "site-menu";

function BrandLogo() {
  const { theme } = useTheme();
  return (
    <img
      src={theme === "dark" ? LOGO.dark : LOGO.light}
      alt={HEADER.logoAlt}
      className="block h-full w-auto"
    />
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "light" ? HEADER.switchToDark : HEADER.switchToLight;
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(styles.toggle, "shrink-0")}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      aria-label={label}
      title={label}
    >
      {/* Both icons stay mounted; CSS swaps them with a turn, so the change animates (Header.module.css). */}
      <Moon className={cn(styles.themeIcon, styles.moon, "absolute inset-0 m-auto")} aria-hidden="true" />
      <Sun className={cn(styles.themeIcon, styles.sun, "absolute inset-0 m-auto")} aria-hidden="true" />
    </Button>
  );
}

/**
 * A nav link that marks itself as the current page: `aria-current="page"` (the underline of the desktop links reads it)
 * and `activeClassName`. Like the router link it replaces, it is also current on the pages below it, so
 * /services/<slug> keeps "Services" marked.
 */
function NavLink({
  href,
  className,
  activeClassName,
  onClick,
  children,
}: {
  href: string;
  className: string;
  activeClassName: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      // Both classes stay on the link (no cn()): tailwind-merge would drop `text-muted-foreground` and turn the
      // current link darker than it is on the live site.
      className={active ? `${className} ${activeClassName}` : className}
    >
      {children}
    </Link>
  );
}

const NAV_LINK =
  "relative text-base font-semibold text-muted-foreground transition-[color] motion-fast after:absolute after:inset-x-0 after:-bottom-[6px] after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-ring after:transition-transform after:motion-out hover:text-foreground hover:after:scale-x-100 aria-[current=page]:after:scale-x-100";
const MENU_ITEM =
  "-mx-5 -mt-px self-stretch border-b border-[color-mix(in_oklab,var(--border)_85%,transparent)] px-5 py-[0.95rem] text-lg font-semibold text-muted-foreground transition-[background-color,border-color,color] motion-fast hover:border-b-transparent hover:bg-[color-mix(in_oklab,var(--muted)_75%,transparent)] hover:text-foreground focus-visible:border-b-transparent focus-visible:bg-[color-mix(in_oklab,var(--muted)_75%,transparent)]";
const PILL = "p-1 text-sm max-md:whitespace-nowrap";
const PILL_INLINE = "inline-flex pl-5";
const PILL_BLOCK = "mt-4 flex w-full justify-center";

/**
 * The "Book a call" pill: a `secondary` Button (no size: the pill sizes itself from its badge) with a round badge on the
 * right. The lime fill, the badge and the hover motion are in Header.module.css. `block` is the full-width version at the
 * bottom of the mobile menu.
 */
function BookCallButton({ block = false, onClick }: { block?: boolean; onClick?: () => void }) {
  return (
    <Button
      href={BOOK_CALL.href}
      variant="secondary"
      size="none"
      onClick={onClick}
      className={cn(PILL, styles.bookCall, block ? [styles.bookCallBlock, PILL_BLOCK] : PILL_INLINE)}
    >
      <span className={styles.label}>{BOOK_CALL.label}</span>{" "}
      <span className={styles.badge} aria-hidden="true">
        <ArrowUpRight className="size-4" />
      </span>
    </Button>
  );
}

/**
 * The site header, sticky at the top: the logo, the main links (from 1024px), the theme button and the "Book a call"
 * pill. Below 1024px the links move into a menu that the menu button opens; Escape closes it. Once the page is scrolled
 * a little the header turns `compact` (a shorter bar with a tinted background), set on the header as `data-compact`.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const updateHeader = () => {
      setCompact((current) => window.scrollY > (current ? 24 : 80));
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      data-compact={compact}
      className="group/header rule-b sticky top-0 z-40 bg-(--header-background) backdrop-filter-none transition-[background-color,border-color,box-shadow,margin-bottom] motion-base motion-reduce:transition-none data-[compact=true]:mb-6 data-[compact=true]:bg-(--header-scrolled-background) data-[compact=true]:shadow-(--shadow-header) max-md:data-[compact=true]:mb-3 dark:backdrop-blur dark:data-[compact=true]:border-b-(--header-scrolled-border) dark:data-[compact=true]:backdrop-blur-[18px] dark:data-[compact=true]:backdrop-saturate-160"
    >
      <div className="container-page relative flex h-18 items-center justify-between transition-[height] motion-base group-data-[compact=true]/header:h-12 max-md:min-h-15 motion-reduce:transition-none lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center">
          <Link href="/" className="font-display inline-flex items-center text-lg font-bold" aria-label={HEADER.homeLabel}>
            <span className="inline-flex h-10 items-center self-center transition-[height] motion-base group-data-[compact=true]/header:h-7 max-md:h-[2.15rem] max-md:group-data-[compact=true]/header:h-[1.6rem] motion-reduce:transition-none">
              <BrandLogo />
            </span>
          </Link>
        </div>

        <nav aria-label={HEADER.navLabel} className="hidden items-center justify-center gap-8 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} href={n.to} className={NAV_LINK} activeClassName="text-foreground">
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex lg:justify-self-end">
          <ThemeToggle />
          <BookCallButton />
        </div>

        <div className="flex items-center gap-1 max-md:ml-auto lg:hidden">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="rounded-md" aria-label={HEADER.menuLabel} aria-expanded={open} aria-controls={MENU_ID} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <div id={MENU_ID} className="animate-menu-in rule-t bg-muted/50 lg:hidden">
          <nav aria-label={HEADER.navLabel} className="container-page flex flex-col items-stretch pb-6 pt-4 text-left">
            {NAV.map((n) => (
              <NavLink key={n.to} href={n.to} onClick={() => setOpen(false)} className={MENU_ITEM} activeClassName="text-foreground">
                {n.label}
              </NavLink>
            ))}
            <BookCallButton block onClick={() => setOpen(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}
