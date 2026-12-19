import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Classicart Nashik" },
      {
        name: "description",
        content:
          "Ideas and finishes from Classicart: jointless wallpapers, gold foil walls, LED signages, canvas frames, UV prints and laser-cut metal.",
      },
      { property: "og:title", content: "Gallery | Classicart Nashik" },
      { property: "og:description", content: "Wallpaper, gold foil, signage, frames and cutting ideas for your space." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const items = PRODUCTS.filter((p) => p.image);
  return (
    <>
      <PageIntro
        eyebrow="Gallery"
        title="Ideas and finishes"
        text="A look at the kind of walls, signs, frames and cut work we make."
      />
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((p, i) =>
            p.image ? (
              <figure key={p.name} className="mb-5 break-inside-avoid overflow-hidden rounded-lg border bg-card shadow-card">
                <img
                  src={p.image.url}
                  alt={p.image.alt}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="w-full object-cover"
                />
                <figcaption className="flex items-center gap-2.5 px-4 py-3 text-sm font-bold">
                  <span className={`size-2.5 rounded-full ${p.dot}`} /> {p.name}
                </figcaption>
              </figure>
            ) : null,
          )}
        </div>
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link to="/contact">Get something like this made</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
