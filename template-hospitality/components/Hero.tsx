"use client";

import { useCallback } from "react";
import { siteConfig } from "@/config";

function scrollToContact() {
  const el = document.getElementById("contact");
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  const handleCtaClick = useCallback((e: React.MouseEvent) => {
    if (document.getElementById("contact")) {
      e.preventDefault();
      scrollToContact();
    }
  }, []);

  const { hero, business } = siteConfig;
  const backgroundPath = hero.backgroundImagePath;

  return (
    <section
      className="relative min-h-[80vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background: solid gradient fallback when image missing, then image, then dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundColor: "var(--color-primary)",
          backgroundImage: [
            "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.55) 100%)",
            `url(${backgroundPath})`,
            "linear-gradient(180deg, var(--color-primary) 0%, #3d2614 50%, #2d1a0f 100%)",
          ].join(", "),
        }}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 100%)",
        }}
        aria-hidden
      />

      {/* Grain texture */}
      <div className="hero-grain absolute inset-0" aria-hidden />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-20 text-center min-h-[80vh] md:min-h-screen w-full max-w-4xl mx-auto">
        {/* Suburb label - staggered 1 */}
        <span
          className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-white/90 mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          {hero.suburbLabel}
        </span>

        {/* Business name and location - staggered 2 (H1 includes Newcastle NSW for SEO) */}
        <h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.25s" }}
        >
          {business.name}, {hero.suburbLabel}
        </h1>

        {/* Tagline - staggered 3 */}
        <p
          className="mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl text-white/95 font-sans max-w-2xl leading-relaxed opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          {business.tagline}
        </p>

        {/* CTA - staggered 4 */}
        <div
          className="mt-10 md:mt-14 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#contact"
            onClick={handleCtaClick}
            className="inline-block rounded-full px-8 py-4 text-base font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-primary)",
            }}
          >
            {hero.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
