import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Phone } from "lucide-react";

import hero from "@/assets/hero-wallpaper.jpg.asset.json";
import { ContactDetails } from "@/components/site/ContactDetails";
import { InquiryForm } from "@/components/site/InquiryForm";
import { SectionHeading } from "@/components/site/PageIntro";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BUSINESS, FAQS, PRODUCTS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Classicart Nashik | Jointless Wallpapers, Gold Foil & Signage" },
      {
        name: "description",
        content:
          "Classicart in Panchavati, Nashik makes jointless and customized wallpapers, gold foil finishes, UV and solvent prints, canvas and LED frames, LED signages and CNC or laser cut work.",
      },
      { property: "og:title", content: "Classicart Nashik | Jointless Wallpapers, Gold Foil & Signage" },
      {
        property: "og:description",
        content: "Walls, signs and prints made to order in Nashik. Send an enquiry for a quote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHY = [
  {
    title: "Everything under one roof",
    text: "Printing, wallpapers, frames, signage and cutting are all handled by one team, so your job stays consistent from design to finish.",
    color: "bg-brand-red",
  },
  {
    title: "Made to your size",
    text: "Every wallpaper, frame and sign is produced to your measurements and your design, not picked from a fixed catalogue.",
    color: "bg-brand-yellow",
  },
  {
    title: "Rich, lasting colour",
    text: "UV and solvent printing give sharp detail and strong colour on walls, boards, canvas and outdoor media.",
    color: "bg-brand-green",
  },
  {
    title: "Precise cutting",
    text: "CNC, laser and laser metal cutting produce clean letters, logos and decorative patterns.",
    color: "bg-brand-blue",
  },
] as const;

const STEPS = [
  { n: "01", title: "Tell us what you need", text: "Send the enquiry form or call us with your idea and the approximate size." },
  { n: "02", title: "Design and material", text: "We help you settle the artwork, the finish and the right material for the job." },
  { n: "03", title: "Print, cut and finish", text: "Your order is produced in-house: printed, cut, framed or foiled as required." },
  { n: "04", title: "Ready for your space", text: "Your finished work is ready to go up on your wall, shop front or office." },
] as const;

function Index() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const galleryPreview = PRODUCTS.filter((p) => p.image && !p.featured).slice(0, 4);
  const phone = BUSINESS.phones[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.05fr_1fr] md:items-center md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
              <span className="stripe-line h-1 w-10" /> {BUSINESS.tagline} · Nashik
            </p>
            <h1 className="mt-5 text-[2.6rem] font-black leading-[1.02] sm:text-6xl">
              Walls, signs and prints that make people{" "}
              <span className="text-primary">stop and look.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              From jointless wallpapers and gold foil finishes to LED signages and laser-cut metal,
              Classicart designs and makes it to order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact">
                  Send an Enquiry <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={phone.href}>
                  <Phone /> {phone.label}
                </a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {["Jointless Wallpapers", "Gold Foil", "LED Signages"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-brand-green" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="stripe-band absolute -left-4 -top-4 h-40 w-28 md:-left-8 md:-top-8 md:h-52 md:w-36" aria-hidden="true" />
            <img
              src={hero.url}
              alt="Living room feature wall covered in a custom botanical wallpaper"
              fetchPriority="high"
              className="relative ml-6 aspect-[4/5] w-[calc(100%-1.5rem)] rounded-lg object-cover shadow-card md:ml-10 md:w-[calc(100%-2.5rem)]"
            />
          </div>
        </div>
      </section>

      {/* Services strip, as listed on the card */}
      <section className="border-y bg-paper" aria-label="What we do">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-3 px-4 py-6">
          {PRODUCTS.map((p) => (
            <li key={p.name} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/80">
              <span className={`size-2.5 rounded-full ${p.dot}`} /> {p.name}
            </li>
          ))}
        </ul>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <SectionHeading
          eyebrow="Featured"
          title="Jointless Wallpapers and Gold Foil"
          text="Two finishes that change how a room feels the moment you walk in."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {featured.map((p) => (
            <article key={p.name} className="overflow-hidden rounded-lg border bg-card shadow-card">
              {p.image ? (
                <img src={p.image.url} alt={p.image.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              ) : null}
              <div className="p-6 md:p-8">
                <h3 className="flex items-center gap-3 text-2xl font-black">
                  <span className={`size-3 rounded-full ${p.dot}`} /> {p.name}
                </h3>
                <p className="mt-3 text-muted-foreground">{p.summary}</p>
                <ul className="mt-5 space-y-2 text-sm font-medium">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-brand-green" /> {pt}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6">
                  <Link to="/contact" search={{ product: p.name }}>
                    Enquire about {p.name}
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All products */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-yellow">Products and services</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">One workshop, many crafts</h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-yellow hover:underline">
              See all products <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.filter((p) => !p.featured).map((p) => (
              <div key={p.name} className="bg-ink p-6">
                <h3 className="flex items-center gap-2.5 text-lg font-extrabold">
                  <span className={`size-2.5 rounded-full ${p.dot}`} /> {p.name}
                </h3>
                <p className="mt-2 text-sm text-ink-foreground/70">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <SectionHeading eyebrow="Why Classicart" title="Craft you can see up close" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-lg border bg-card p-6">
              <span className={`block h-1.5 w-12 ${w.color}`} />
              <h3 className="mt-5 text-lg font-extrabold">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <SectionHeading eyebrow="How it works" title="From idea to finished work in four steps" />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n}>
                <p className="font-display text-5xl font-black text-primary/25">{s.n}</p>
                <h3 className="mt-2 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Gallery" title="Ideas for your walls and shop front" />
          <Link to="/gallery" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
            Open the gallery <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {galleryPreview.map((p) =>
            p.image ? (
              <figure key={p.name} className="group relative overflow-hidden rounded-lg">
                <img
                  src={p.image.url}
                  alt={p.image.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-ink/80 px-3 py-2 text-xs font-bold text-ink-foreground">
                  {p.name}
                </figcaption>
              </figure>
            ) : null,
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.4fr] md:py-24">
          <SectionHeading
            eyebrow="Questions"
            title="Good to know"
            text="Short answers to what customers ask us most often."
          />
          <Accordion type="single" collapsible className="rounded-lg border bg-card px-6">
            {FAQS.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base font-bold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Enquiry */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.3fr] md:py-24" id="enquiry">
        <div>
          <SectionHeading
            eyebrow="Enquiry"
            title="Tell us about your project"
            text="Share what you have in mind and we will get back to you."
          />
          <div className="mt-8">
            <ContactDetails />
          </div>
        </div>
        <InquiryForm />
      </section>
    </>
  );
}
