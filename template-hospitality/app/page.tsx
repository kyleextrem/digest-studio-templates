import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { BusinessHours } from "@/components/BusinessHours";
import { siteConfig } from "@/config";
import { HomeContentSnippet } from "./_components/HomeContentSnippet";
import { FeaturedMenu } from "./_components/FeaturedMenu";
import { GalleryPreview } from "./_components/GalleryPreview";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.home.title,
  description: siteConfig.pageSeo.home.description,
  openGraph: {
    title: siteConfig.pageSeo.home.title,
    description: siteConfig.pageSeo.home.description,
    images: [siteConfig.openGraphImagePath],
  },
};

export default function HomePage() {
  const featured = [
    siteConfig.menu.categories[0]?.items[0],
    siteConfig.menu.categories[1]?.items[0],
    siteConfig.menu.categories[2]?.items[0],
  ].filter(Boolean);

  return (
    <>
      <Hero />
      <HomeContentSnippet />
      <FeaturedMenu items={featured} />
      <GalleryPreview />
      <section className="border-t border-stone-200/80 bg-stone-100 py-20 px-6">
        <div className="mx-auto max-w-4xl px-6">
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold mb-8 tracking-tight text-center"
            style={{ color: "var(--color-primary)" }}
          >
            Opening hours
          </h2>
          <BusinessHours />
        </div>
      </section>
      <section
        id="contact"
        className="border-t border-stone-200/80 bg-stone-50 py-20 px-6"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold mb-3 tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Get in touch
          </h2>
          <p className="text-stone-600 mb-8">
            {siteConfig.business.address}, {siteConfig.business.suburb}
          </p>
          <Link
            href={siteConfig.links.contact}
            className="inline-block rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
