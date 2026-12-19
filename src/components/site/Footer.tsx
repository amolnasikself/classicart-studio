import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import logo from "@/assets/classicart-logo.png.asset.json";
import { BUSINESS, NAV_LINKS, PRODUCTS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="stripe-line h-1.5" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1.4fr_1.2fr]">
        <div>
          <div className="inline-block rounded-md bg-background p-3">
            <img src={logo.url} alt="Classicart logo" width={112} height={112} loading="lazy" className="size-28" />
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-foreground/70">
            {BUSINESS.tagline}. Wallpapers, gold foil, printing, signage and cutting, made to order in Nashik.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-brand-yellow">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-brand-yellow">Products</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1 lg:grid-cols-2">
            {PRODUCTS.map((p) => (
              <li key={p.name} className="flex items-center gap-2 text-ink-foreground/80">
                <span className={`size-2 shrink-0 rounded-full ${p.dot}`} />
                {p.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-brand-yellow">Visit or call</h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-red" />
              <span>
                {BUSINESS.addressLines[0]}
                <br />
                {BUSINESS.addressLines[1]}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-green" />
              <span className="flex flex-col">
                {BUSINESS.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-ink-foreground">
                    {p.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand-teal" />
              <a href={`mailto:${BUSINESS.email}`} className="break-all hover:text-ink-foreground">
                {BUSINESS.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-foreground/60">
          © {new Date().getFullYear()} Classicart, Nashik. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
