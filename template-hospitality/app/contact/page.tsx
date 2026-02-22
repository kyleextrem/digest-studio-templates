import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { BusinessHours } from "@/components/BusinessHours";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.contact.title,
  description: siteConfig.pageSeo.contact.description,
  openGraph: {
    title: siteConfig.pageSeo.contact.title,
    description: siteConfig.pageSeo.contact.description,
    images: [siteConfig.openGraphImagePath],
  },
};

export default function ContactPage() {
  const { business, googleMapsEmbedUrl } = siteConfig;
  const phoneHref = `tel:${business.phone.replace(/\s/g, "")}`;

  return (
    <div className="bg-stone-50 min-h-[60vh] border-t border-stone-200/80">
      <section className="border-b border-stone-200/80 bg-stone-100 py-12 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-6"
            style={{ color: "var(--color-primary)" }}
          >
            Contact
          </h1>
          <a
            href={phoneHref}
            className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            <Phone className="h-6 w-6 shrink-0" />
            {business.phone}
          </a>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-16 items-start">
          <ContactForm />
          <div className="space-y-10">
            <div>
              <h2
                className="font-display text-xl font-semibold mb-3 tracking-tight"
                style={{ color: "var(--color-primary)" }}
              >
                Address
              </h2>
              <p className="text-stone-600">
                {business.address}
                <br />
                {business.suburb}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.address} ${business.suburb}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium underline hover:no-underline"
                style={{ color: "var(--color-primary)" }}
              >
                Open in Google Maps
              </a>
            </div>
            <BusinessHours />
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200/80 overflow-hidden">
        <div className="aspect-video w-full">
          <iframe
            title="Location map"
            src={googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block"
          />
        </div>
      </section>
    </div>
  );
}
