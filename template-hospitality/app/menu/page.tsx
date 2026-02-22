import type { Metadata } from "next";
import { siteConfig } from "@/config";
import { MenuTabs } from "./_components/MenuTabs";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.menu.title,
  description: siteConfig.pageSeo.menu.description,
  openGraph: {
    title: siteConfig.pageSeo.menu.title,
    description: siteConfig.pageSeo.menu.description,
    images: [siteConfig.openGraphImagePath],
  },
};

export default function MenuPage() {
  return (
    <section className="bg-stone-50 min-h-[60vh] border-t border-stone-200/80">
      <div className="mx-auto max-w-4xl py-16 sm:py-24 px-6">
        <header className="mb-12">
          <h1
            className="font-display text-4xl sm:text-5xl font-semibold tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Menu
          </h1>
          <p className="mt-3 text-stone-600 max-w-xl">
            {siteConfig.pageSeo.menu.description}
          </p>
        </header>
        <MenuTabs categories={siteConfig.menu.categories} />
      </div>
    </section>
  );
}
