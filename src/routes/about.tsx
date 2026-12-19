import { createFileRoute, Link } from "@tanstack/react-router";

import logo from "@/assets/classicart-logo.png.asset.json";
import { ContactDetails } from "@/components/site/ContactDetails";
import { PageIntro, SectionHeading } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Classicart | Maestro of Signages, Nashik" },
      {
        name: "description",
        content:
          "Classicart is a printing, wallpaper and signage workshop opposite Panchavati College in Nashik, making custom walls, frames, signs and cut work.",
      },
      { property: "og:title", content: "About Classicart | Maestro of Signages, Nashik" },
      { property: "og:description", content: "The Nashik workshop behind custom wallpapers, gold foil, signage and cutting." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Made to order", text: "Each job starts from your space, your brand and your measurements.", color: "bg-brand-red" },
  { title: "Attention to finish", text: "Clean edges, true colours and neat fitting are what make the work look right.", color: "bg-brand-green" },
  { title: "Straight advice", text: "We suggest the material and method that suits the job, indoors or outdoors.", color: "bg-brand-blue" },
] as const;

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title="Maestro of Signages"
        text="Classicart is a Nashik workshop for wallpapers, printing, signage and precision cutting."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-[auto_1fr] md:items-center md:py-20">
        <div className="relative mx-auto w-56">
          <div className="stripe-band absolute -left-5 -top-5 h-32 w-20" aria-hidden="true" />
          <div className="relative rounded-lg border bg-card p-5 shadow-card">
            <img src={logo.url} alt="Classicart logo" width={220} height={220} className="w-full" />
          </div>
        </div>
        <div className="space-y-4 text-lg text-muted-foreground">
          <h2 className="text-3xl font-black text-foreground">Colour, craft and precision in one place</h2>
          <p>
            Classicart brings printing, wall decor and sign making together. Whether it is a jointless
            wallpaper for a living room, a gold foil feature wall, a canvas frame, or an LED sign board
            for a new shop, the work is designed and produced to suit the place it is going to.
          </p>
          <p>
            You will find us opposite Panchavati College in Takle Nagar, Panchavati, Nashik.
          </p>
        </div>
      </section>

      <section className="border-y bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <SectionHeading eyebrow="How we work" title="What you can expect from us" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-lg border bg-card p-6">
                <span className={`block h-1.5 w-12 ${v.color}`} />
                <h3 className="mt-5 text-lg font-extrabold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <SectionHeading eyebrow="What we do" title="Our work at a glance" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {PRODUCTS.map((p) => (
              <li key={p.name} className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide">
                <span className={`size-2.5 rounded-full ${p.dot}`} /> {p.name}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <Link to="/products">See all products</Link>
          </Button>
        </div>
        <div>
          <SectionHeading eyebrow="Find us" title="Visit the shop" />
          <div className="mt-8">
            <ContactDetails />
          </div>
        </div>
      </section>
    </>
  );
}
