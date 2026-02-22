"use client";

import { useState } from "react";
import type { MenuCategory } from "@/config";

interface MenuTabsProps {
  categories: MenuCategory[];
}

export function MenuTabs({ categories }: MenuTabsProps) {
  const [active, setActive] = useState(categories[0]?.name ?? "");

  return (
    <div>
      <nav
        className="flex gap-2 overflow-x-auto pb-4 -mx-1 scrollbar-hide"
        role="tablist"
        aria-label="Menu categories"
      >
        {categories.map((cat) => (
          <button
            key={cat.name}
            type="button"
            role="tab"
            aria-selected={active === cat.name}
            onClick={() => setActive(cat.name)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 ${
              active === cat.name
                ? "text-white"
                : "bg-stone-200/80 text-stone-700 hover:bg-stone-300/80"
            }`}
            style={
              active === cat.name
                ? { backgroundColor: "var(--color-primary)" }
                : undefined
            }
          >
            {cat.name}
          </button>
        ))}
      </nav>
      <div className="mt-6">
        {categories.map((category) => (
          <div
            key={category.name}
            role="tabpanel"
            hidden={active !== category.name}
            className={active !== category.name ? "hidden" : undefined}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex justify-between gap-4 items-start">
                    <div>
                      <h3 className="font-display font-semibold text-stone-800">
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="mt-1 text-sm text-stone-600">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <span
                      className="font-semibold shrink-0"
                      style={{ color: "var(--color-primary)" }}
                    >
                      ${item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
