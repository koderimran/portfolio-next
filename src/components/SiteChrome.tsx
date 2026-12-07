"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, ArrowRight, ArrowUp, Mail, Phone, MapPin, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, SERVICES } from "@/lib/site";
import { BUNDLE } from "@/lib/bundle";
import { Reveal } from "@/components/Reveal";
import { AmbientGlow } from "@/components/Ambient";
import { useTheme } from "@/components/ThemeProvider";

/** The two logo files in public/images: the brush logo for the light theme, the neon brush logo for the dark one. */
const LOGO = {
  light: "/images/koder-imran-brush.png",
  dark: "/images/koder-imran-neon-brush.png",
} as const;

function BrandLogo() {
  const { theme } = useTheme();
  return (
    <img
      src={theme === "dark" ? LOGO.dark : LOGO.light}
      alt="Koder Imran logo"
      className="brand-logo"
    />
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  return (
    <Button
      variant="ghost"
      size="icon"
      className="theme-toggle shrink-0"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      aria-label={label}
      title={label}
    >
      {/* Both icons stay mounted; CSS swaps them with a turn, so the change animates. */}
      <Moon className="theme-icon theme-icon-moon" aria-hidden="true" />
      <Sun className="theme-icon theme-icon-sun" aria-hidden="true" />
    </Button>
  );
}

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

/**
 * A nav link that marks itself as the current page: `aria-current="page"` (the `.nav-link` underline reads it) and
 * `activeClassName`. Like the router link it replaces, it is also current on the pages below it, so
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
      className={active ? `${className} ${activeClassName}` : className}
    >
      {children}
    </Link>
  );
}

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

  return (
    <header data-compact={compact} className="site-header rule-b sticky top-0 z-40 backdrop-blur">
      <div className="site-header-row container-page relative flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center">
          <Link href="/" className="font-display inline-flex items-center text-lg font-bold" aria-label="Koder Imran — home">
            <span className="site-header-logo inline-flex items-center">
              <BrandLogo />
            </span>
          </Link>
        </div>

        <nav className="hidden items-center justify-center gap-8 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} href={n.to} className="nav-link text-base font-semibold text-muted-foreground hover:text-foreground" activeClassName="text-foreground">
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex lg:justify-self-end">
          <ThemeToggle />
          <Link href="/contact" className="btn btn-ink header-book-call inline-flex items-center rounded-full !p-1 !pl-5 text-sm font-bold">
            <span className="header-book-call-label">Book a free call</span> <span className="hero-audit-icon" aria-hidden="true"><ArrowUpRight className="size-4" /></span>
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <div className="animate-menu-in rule-t bg-muted/50 lg:hidden">
          <nav className="container-page flex flex-col items-stretch pb-6 pt-4 text-left">
            {NAV.map((n) => (
              <NavLink key={n.to} href={n.to} onClick={() => setOpen(false)} className="menu-item text-lg font-semibold text-muted-foreground hover:text-foreground" activeClassName="text-foreground">
                {n.label}
              </NavLink>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-ink header-book-call header-book-call--block mt-4 flex w-full items-center justify-center gap-3 rounded-full !p-1 text-sm font-bold"><span className="header-book-call-label">Book a free call</span> <span className="hero-audit-icon" aria-hidden="true"><ArrowUpRight className="size-4" /></span></Link>
          </nav>
        </div>
      )}

    </header>
  );
}

/**
 * The closing call-to-action band. The wording can be changed per page; the defaults are the site-wide text.
 * `lead` is the first line of the heading, `accent` the second (green serif italic), `button` the label.
 * Its look is the `.cta-band` class in globals.css: a light sage card in the light theme, the deep green card in the
 * dark theme. From 1024px it is split in two by a hairline: the proposal (heading) on the left, the offer (text and
 * the one button) on the right. The button is the source of the signal rings (`.cta-signal`).
 */
export function CtaBand({
  lead = "Power Your Business Growth with",
  accent = "Websites, Ads & Analytics",
  button = "Get a free audit",
}: {
  lead?: string;
  accent?: string;
  button?: string;
} = {}) {
  return (
    <section className="container-page pt-12 pb-20">
      <Reveal className="cta-band relative isolate overflow-hidden rounded-3xl">
        <div className="relative z-10 grid min-w-0 lg:grid-cols-[1.35fr_1fr]">
          <div className="px-5 py-9 sm:px-8 sm:py-12 md:px-14 md:py-14 lg:flex lg:items-center">
            <h2 className="text-reveal w-full text-3xl font-bold md:text-4xl lg:text-5xl">
              <span className="block">{lead}</span>
              <span className="cta-band-accent font-serif font-medium italic">{accent}</span>
            </h2>
          </div>
          <div className="cta-band-offer flex min-w-0 flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-14 md:py-10 lg:flex-col lg:items-start lg:justify-center lg:gap-7 lg:px-12 lg:py-14">
            <p className="cta-band-text text-reveal md:max-w-md">
              <strong className="cta-band-strong font-bold">Free 30-Minute Audit</strong> of your website, tracking or Google Ads account — with clear recommendations to help you move forward.
            </p>
            <div className="cta-signal md:shrink-0">
              <Link href="/contact" className="btn btn-lg btn-signal text-center">
                {button} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/**
 * The marks of the social networks, drawn here on the same 24px grid with the same 2px round strokes as the lucide
 * icons (lucide-react no longer ships brand icons from version 1, so they are not imported). Keyed by the `label` in
 * `SITE.socials`; a network without a mark here gets a globe.
 */
const SOCIAL_MARKS: Record<string, ReactNode> = {
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  Instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
  X: (
    <>
      <path d="M4 4l11.733 16H20L8.267 4z" />
      <path d="M4 20l6.768-6.768m2.46-2.46L20 4" />
    </>
  ),
};

function SocialIcon({ label }: { label: string }) {
  const mark = SOCIAL_MARKS[label];
  if (!mark) return <Globe className="footer-icon" aria-hidden="true" />;
  return (
    <svg
      className="footer-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {mark}
    </svg>
  );
}

/**
 * The brand name for the footer's big line, split into its words so the first ("Koder") and the rest ("Imran") can
 * take the two colours of the logo. The words are joined by a real space, so the text still reads "Koder Imran".
 */
function BrandWords() {
  const [first, ...rest] = SITE.brand.split(" ");
  return (
    <>
      <span className="fb-a">{first}</span>
      {rest.length > 0 && (
        <>
          {" "}
          <span className="fb-b">{rest.join(" ")}</span>
        </>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="ambient-host relative isolate overflow-hidden">
      <AmbientGlow variant="package" />

      <div className="container-page pt-14 md:pt-16">
        <p className="footer-brand">
          <span className="fb-fill"><BrandWords /></span>
          <span className="fb-axis" aria-hidden="true" />
        </p>

        <div className="mx-auto mt-8 max-w-xl text-center md:mt-10">
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {SITE.name} — {SITE.role}. Helping e-commerce brands and service businesses grow with measurable results.
          </p>
        </div>
      </div>

      {/* The hairlines run the full width of the footer; their content sits in the normal container. */}
      <div className="mt-12 border-t md:mt-14">
        <div className="container-page">
          <nav
            aria-label="Footer"
            className="mx-auto grid max-w-4xl gap-10 pb-12 pt-10 text-sm md:grid-cols-[1.05fr_1.35fr_0.7fr] md:gap-6 lg:gap-12"
          >
            <div>
              <p className="eyebrow mb-4">Contact</p>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <a href={`mailto:${SITE.email}`} className="footer-link footer-row">
                    <Mail className="footer-icon" aria-hidden="true" />
                    <span className="min-w-0 break-all">{SITE.email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${SITE.phone}`} className="footer-link footer-row">
                    <Phone className="footer-icon" aria-hidden="true" />
                    <span>{SITE.phone}</span>
                  </a>
                </li>
                <li className="footer-row">
                  <MapPin className="footer-icon" aria-hidden="true" />
                  <span>{SITE.location}</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Services</p>
              <ul className="space-y-3 text-muted-foreground">
                {SERVICES.map((service) => (
                  <li key={service.slug}><Link href={`/services/${service.slug}`} className="footer-link">{service.title}</Link></li>
                ))}
                <li><Link href={BUNDLE.path} className="footer-link font-semibold text-foreground">{BUNDLE.name}</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Social</p>
              <ul className="space-y-3 text-muted-foreground">
                {SITE.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer me" className="footer-link footer-row">
                      <SocialIcon label={s.label} />
                      <span>{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <div className="border-t">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="inline-flex items-center gap-1.5 font-semibold text-foreground"
            >
              Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
