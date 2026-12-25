"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUp, Mail, Phone, MapPin, Globe } from "lucide-react";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/social";
import { FOOTER } from "@/data/shared/common";
import { SERVICES } from "@/data/shared/services";
import { BUNDLE } from "@/data/shared/package";
import { AmbientGlow } from "@/components/ui/Ambient";
import styles from "./Footer.module.css";

// Shared by every link in the footer: colour and the 4px nudge on hover (devices that can hover), and long words wrap on phones.
const LINK =
  "transition-[color,padding-left] motion-fast hover:pl-[4px] hover:text-foreground max-md:[overflow-wrap:anywhere]";
// A list row with an icon in front (Contact and Social): the icon in the accent colour, the text beside it.
const ROW = "flex items-center gap-2.5";
const ICON = "size-4 flex-none text-emphasis";

/**
 * The marks of the social networks, drawn here on the same 24px grid with the same 2px round strokes as the lucide
 * icons (lucide-react no longer ships brand icons from version 1, so they are not imported). Keyed by the `label` in
 * `SOCIALS` (src/config/social.ts); a network without a mark here gets a globe.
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
  if (!mark) return <Globe className={ICON} aria-hidden="true" />;
  return (
    <svg
      className={ICON}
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
      <span className={styles.a}>{first}</span>
      {rest.length > 0 && (
        <>
          {" "}
          <span className={styles.b}>{rest.join(" ")}</span>
        </>
      )}
    </>
  );
}

/**
 * The site footer: the big brand line and a short intro on top, then the three columns (contact, services, social) and
 * the bottom bar with the copyright and the "back to top" button. The brand line scales with the width of its box; its size and the gradient are in
 * Footer.module.css and the `--fb-*` tokens of styles/theme.css.
 */
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden max-md:[overflow-wrap:anywhere]">
      <AmbientGlow variant="package" />

      <div className="container-page pt-14 md:pt-16">
        <p className={`${styles.brand} @container grid overflow-hidden select-none`}>
          <span className={`${styles.fill} col-start-1 row-start-1 -ml-[0.0265em] block font-display text-(length:--fb-size) leading-[0.8] font-bold tracking-[-0.035em] whitespace-nowrap`}>
            <BrandWords />
          </span>
          <span className={`${styles.axis} col-start-1 row-start-2 mt-[calc(var(--fb-size)*0.03)] block h-[12px]`} aria-hidden="true" />
        </p>

        <div className="mx-auto mt-8 max-w-xl text-center md:mt-10">
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {SITE.name} — {SITE.role}. {FOOTER.intro}
          </p>
        </div>
      </div>

      {/* The hairlines run the full width of the footer; their content sits in the normal container. */}
      <div className="mt-12 border-t md:mt-14">
        <div className="container-page">
          <nav
            aria-label={FOOTER.navLabel}
            className="mx-auto grid max-w-4xl gap-10 pb-12 pt-10 text-sm md:grid-cols-[1.05fr_1.35fr_0.7fr] md:gap-6 lg:gap-12"
          >
            <div>
              <p className="eyebrow mb-4">{FOOTER.contact}</p>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <a href={`mailto:${SITE.email}`} className={`${LINK} ${ROW}`}>
                    <Mail className={ICON} aria-hidden="true" />
                    <span className="min-w-0 break-all">{SITE.email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${SITE.phone}`} className={`${LINK} ${ROW}`}>
                    <Phone className={ICON} aria-hidden="true" />
                    <span>{SITE.phone}</span>
                  </a>
                </li>
                <li className={ROW}>
                  <MapPin className={ICON} aria-hidden="true" />
                  <span>{SITE.location}</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">{FOOTER.services}</p>
              <ul className="space-y-3 text-muted-foreground">
                {SERVICES.map((service) => (
                  <li key={service.slug}><Link href={`/services/${service.slug}`} className={LINK}>{service.title}</Link></li>
                ))}
                <li><Link href={BUNDLE.path} className={`${LINK} font-semibold text-foreground`}>{BUNDLE.name}</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">{FOOTER.social}</p>
              <ul className="space-y-3 text-muted-foreground">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer me" className={`${LINK} ${ROW}`}>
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
            <p>© {new Date().getFullYear()} {SITE.name}. {FOOTER.rights}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="inline-flex items-center gap-1.5 font-semibold text-foreground"
            >
              {FOOTER.backToTop} <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
