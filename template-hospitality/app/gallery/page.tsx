import type { Metadata } from "next";
import { siteConfig } from "@/config";
import { GalleryGrid } from "./_components/GalleryGrid";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.gallery.title,
  description: siteConfig.pageSeo.gallery.description,
  openGraph: {
    title: siteConfig.pageSeo.gallery.title,
    description: siteConfig.pageSeo.gallery.description,
    images: [siteConfig.openGraphImagePath],
  },
};

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
];

export default function GalleryPage() {
  return (
    <section className="bg-stone-50 min-h-[60vh] border-t border-stone-200/80 py-16 sm:py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12">
          <h1
            className="font-display text-4xl sm:text-5xl font-semibold tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Gallery
          </h1>
          <p className="mt-3 text-stone-600 max-w-xl">
            {siteConfig.pageSeo.gallery.description}
          </p>
        </header>
        <GalleryGrid images={GALLERY_IMAGES} businessName={siteConfig.business.name} />
      </div>
    </section>
  );
}
