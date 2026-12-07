"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { AmbientGlow } from "@/components/ui/Ambient";

const NEEDS = ["Google Ads", "GA4 / Tracking", "Shopify store", "WordPress / WooCommerce", "Not sure yet"];

export function ContactSection() {
  const [need, setNeed] = useState(NEEDS[0]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nWebsite: ${f.get("website")}\nService: ${need}\n\n${f.get("message")}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project inquiry: ${need}`)}&body=${encodeURIComponent(body)}`;
  }
  const field = "w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring";
  return (
    <section className="bg-grid ambient-host">
      <AmbientGlow />
      <div className="container-page grid gap-8 py-12 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12 lg:py-20">
        <div>
          <p className="eyebrow animate-rise">Contact</p>
          <h1 className="page-hero-title title-settle mt-4 font-bold">Let's grow your business.</h1>
          <p className="animate-rise mt-6 text-lg text-muted-foreground" style={{ animationDelay: "180ms" }}>Tell me about your project. I usually reply within 24 hours with next steps and a free quick audit.</p>
          <ul className="mt-10 space-y-5">
            <li><a href={`mailto:${SITE.email}`} className="flex min-w-0 items-center gap-3 font-semibold"><span className="grid size-11 place-items-center rounded-xl bg-accent"><Mail className="size-5" /></span><span className="min-w-0 break-all">{SITE.email}</span></a></li>
            <li><a href={`tel:${SITE.phone}`} className="flex items-center gap-4 font-semibold"><span className="grid size-11 place-items-center rounded-xl bg-accent"><Phone className="size-5" /></span><span className="min-w-0 break-words">{SITE.phone}</span></a></li>
            <li className="flex items-center gap-4 font-semibold"><span className="grid size-11 place-items-center rounded-xl bg-accent"><MapPin className="size-5" /></span>{SITE.location}</li>
          </ul>
        </div>
        <form onSubmit={submit} className="animate-rise min-w-0 space-y-4 rounded-3xl border bg-card p-5 shadow-soft sm:p-7 lg:p-8" style={{ animationDelay: "180ms" }}>
          <div>
            <p className="mb-3 text-sm font-semibold">What do you need help with?</p>
            <div className="flex flex-wrap gap-2">
              {NEEDS.map((n) => (
                <button type="button" key={n} onClick={() => setNeed(n)} aria-pressed={need === n} className="chip rounded-full px-4 py-2 text-sm font-semibold">{n}</button>
              ))}

            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input required name="name" placeholder="Your name" className={field} maxLength={100} />
            <input required type="email" name="email" placeholder="Email" className={field} maxLength={255} />
          </div>
          <input name="website" placeholder="Website URL (optional)" className={field} maxLength={255} />
          <textarea required name="message" rows={5} placeholder="Tell me about your goals, budget and timeline" className={field} maxLength={2000} />
          <button type="submit" className="btn btn-lg btn-signal w-full">Send message <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" /></button>
        </form>
      </div>
    </section>
  );
}
