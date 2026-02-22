import { siteConfig } from "@/config";

export function Gallery() {
  return (
    <section className="max-w-5xl mx-auto">
      <h2
        className="font-display text-3xl sm:text-4xl font-semibold mb-3 tracking-tight"
        style={{ color: "var(--color-primary)" }}
      >
        Gallery
      </h2>
      <p className="text-stone-600 mb-10 max-w-xl">
        Images for {siteConfig.business.name}. Add images to public/images and
        render them here.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="aspect-square rounded-xl bg-stone-200/80 border border-stone-200 flex items-center justify-center text-stone-500 text-sm transition-colors duration-200 hover:bg-stone-300/60"
          >
            Image {i}
          </div>
        ))}
      </div>
    </section>
  );
}
