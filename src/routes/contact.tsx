import { createFileRoute } from "@tanstack/react-router";

import { ContactDetails } from "@/components/site/ContactDetails";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageIntro } from "@/components/site/PageIntro";
import { BUSINESS } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { product?: string } => {
    const product = search["product"];
    return typeof product === "string" && product.length <= 80 ? { product } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact & Enquiry | Classicart Nashik" },
      {
        name: "description",
        content:
          "Send an enquiry to Classicart, opp. Panchavati College, Takle Nagar, Panchavati, Nashik. Call 0253-2513312 or 0253-2513412.",
      },
      { property: "og:title", content: "Contact & Enquiry | Classicart Nashik" },
      { property: "og:description", content: "Send an enquiry, call us or visit the shop in Panchavati, Nashik." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { product } = Route.useSearch();
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Send us an enquiry"
        text="Tell us what you need and we will get back to you. You can also call or visit the shop."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
        <InquiryForm key={product ?? ""} {...(product ? { defaultProduct: product } : {})} />
        <div className="space-y-8">
          <ContactDetails />
          <iframe
            title="Map showing Classicart near Panchavati College, Nashik"
            src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full rounded-lg border"
          />
        </div>
      </section>
    </>
  );
}
