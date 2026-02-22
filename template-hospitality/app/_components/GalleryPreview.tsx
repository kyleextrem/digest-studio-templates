import Link from "next/link";
import { siteConfig } from "@/config";

const PLACEHOLDERS = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80",
];

export function GalleryPreview() {
  return (
    <section className="border-t border-stone-200/80 bg-stone-50 py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Gallery
          </h2>
          <Link
            href="/gallery"
            className="text-sm font-semibold underline hover:no-underline shrink-0"
            style={{ color: "var(--color-primary)" }}
          >
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {PLACEHOLDERS.map((src, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-xl overflow-hidden bg-stone-200"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${siteConfig.business.name} gallery ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
