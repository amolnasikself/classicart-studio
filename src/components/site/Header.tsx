import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";

import mark from "@/assets/classicart-mark.png.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BUSINESS, NAV_LINKS } from "@/lib/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-black tracking-tighter ${className}`}>
      <span className="text-brand-red">Classic</span>
      <span className="text-ink">art</span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const phone = BUSINESS.phones[0];

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm">
      <div className="stripe-line h-1.5" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 border-b px-4 md:h-20 md:border-b-0">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="Classicart home">
          <img src={mark.url} alt="Classicart logo" width={48} height={48} className="size-11 shrink-0 md:size-12" />
          <span className="min-w-0 leading-none">
            <Wordmark className="block text-2xl md:text-[1.7rem]" />
            <span className="mt-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {BUSINESS.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="text-sm font-semibold text-foreground/75 transition-colors hover:text-primary data-[status=active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={phone.href}
            className="hidden items-center gap-2 text-sm font-bold text-foreground lg:flex"
          >
            <Phone className="size-4 text-primary" />
            {phone.label}
          </a>
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/contact">Get a Quote</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="md:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0">
              <div className="stripe-line h-1.5" />
              <SheetTitle className="px-6 pt-6">
                <Wordmark className="text-2xl" />
              </SheetTitle>
              <nav className="mt-4 flex flex-col px-3" aria-label="Mobile">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-base font-semibold text-foreground/80 data-[status=active]:bg-secondary data-[status=active]:text-primary"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 space-y-2 px-6">
                <Button asChild className="w-full">
                  <Link to="/contact" onClick={() => setOpen(false)}>
                    Get a Quote
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={phone.href}>
                    <Phone /> Call {phone.label}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
