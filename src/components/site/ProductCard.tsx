import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { Product } from "@/lib/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border bg-card shadow-card">
      {product.image ? (
        <div className="aspect-[4/3] overflow-hidden bg-secondary">
          <img
            src={product.image.url}
            alt={product.image.alt}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className={`h-3 ${product.dot}`} />
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center gap-2.5 text-xl font-extrabold">
          <span className={`size-2.5 shrink-0 rounded-full ${product.dot}`} />
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{product.summary}</p>
        <ul className="mt-4 space-y-1.5 text-sm">
          {product.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span className="mt-2 h-px w-3 shrink-0 bg-foreground/40" />
              {pt}
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          search={{ product: product.name }}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-primary hover:underline"
        >
          Enquire about {product.name} <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
