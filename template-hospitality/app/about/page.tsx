import type { Metadata } from "next";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.about.title,
  description: siteConfig.pageSeo.about.description,
  openGraph: {
    title: siteConfig.pageSeo.about.title,
    description: siteConfig.pageSeo.about.description,
    images: [siteConfig.openGraphImagePath],
  },
};

export default function AboutPage() {
  const { about, business } = siteConfig;

  return (
    <div className="bg-stone-50 border-t border-stone-200/80">
      <section className="relative h-[40vh] min-h-[280px] w-full">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${about.heroImagePath})`,
            backgroundColor: "var(--color-primary)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            About {business.name}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl py-16 sm:py-24 px-6">
        <div className="prose prose-stone max-w-none">
          {about.storyParagraphs.map((para, i) => (
            <p
              key={i}
              className="text-lg text-stone-600 leading-relaxed mb-6"
            >
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200/80 bg-stone-100 py-16 sm:py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold mb-10 tracking-tight text-center"
            style={{ color: "var(--color-primary)" }}
          >
            What we care about
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {about.values.map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-stone-200 bg-white p-6 text-center shadow-sm"
              >
                <h3
                  className="font-display text-lg font-semibold mb-2"
                  style={{ color: "var(--color-primary)" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200/80 py-16 sm:py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold mb-6 tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Our team
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto mb-10">
            The people behind {business.name}. Replace this with team bios and
            photos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-xl border border-stone-200 bg-stone-100 aspect-square max-w-[200px] mx-auto flex items-center justify-center text-stone-500 text-sm"
              >
                Team member {i}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
