import { siteConfig } from "@/config";

export function HomeContentSnippet() {
  return (
    <section className="border-t border-stone-200/80 bg-stone-50 py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.home.aboutImagePath}
              alt={`${siteConfig.business.name} interior`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold mb-6 tracking-tight"
              style={{ color: "var(--color-primary)" }}
            >
              Welcome to {siteConfig.business.name}
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              {siteConfig.home.aboutSnippet}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
