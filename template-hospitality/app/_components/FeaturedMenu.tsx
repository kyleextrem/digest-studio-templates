import Link from "next/link";
import { siteConfig } from "@/config";
import type { MenuItem } from "@/config";

interface FeaturedMenuProps {
  items: (MenuItem | undefined)[];
}

export function FeaturedMenu({ items }: FeaturedMenuProps) {
  const list = items.filter((i): i is MenuItem => i != null);
  if (list.length === 0) return null;

  return (
    <section className="border-t border-stone-200/80 bg-stone-100 py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Featured
          </h2>
          <Link
            href="/menu"
            className="text-sm font-semibold underline hover:no-underline shrink-0"
            style={{ color: "var(--color-primary)" }}
          >
            View full menu
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {list.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="font-display text-lg font-semibold text-stone-800">
                {item.name}
              </h3>
              {item.description && (
                <p className="mt-2 text-sm text-stone-600 line-clamp-2">
                  {item.description}
                </p>
              )}
              <p
                className="mt-3 font-semibold"
                style={{ color: "var(--color-primary)" }}
              >
                ${item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
