import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/PageIntro";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Services | Classicart Nashik" },
      {
        name: "description",
        content:
          "Jointless wallpaper, gold foil, customized wallpaper, UV and solvent printing, canvas frames, LED signages and frames, CNC, laser and laser metal cutting by Classicart, Nashik.",
      },
      { property: "og:title", content: "Products & Services | Classicart Nashik" },
      {
        property: "og:description",
        content: "Everything Classicart makes: wallpapers, gold foil, printing, frames, signage and cutting.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Products and services"
        title="Everything we make"
        text="Wallpapers and gold foil for your interiors, printing and frames for your art, signage and cutting for your business."
      />
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start gap-4 rounded-lg bg-ink p-8 text-ink-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black">Need something not listed here?</h2>
            <p className="mt-1 text-ink-foreground/70">Tell us what you have in mind and we will let you know how we can make it.</p>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">Send an Enquiry</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
