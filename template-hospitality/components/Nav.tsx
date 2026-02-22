"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useCallback, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config";

const navItems: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: siteConfig.links.menu },
  { label: "About", href: siteConfig.links.about },
  { label: "Gallery", href: siteConfig.links.gallery },
  { label: "Contact", href: siteConfig.links.contact },
];

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-stone-50/98 backdrop-blur-md shadow-sm transition-shadow duration-200"
      style={{ borderColor: "rgba(107, 68, 35, 0.2)" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight transition-colors duration-200 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
          style={{ color: "var(--color-primary)" }}
          onClick={closeMobile}
        >
          {siteConfig.business.name}
        </Link>

        {/* Desktop links - only visible md and up */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map(({ label, href }) => {
            const isActive =
              pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative text-sm font-medium transition-colors duration-200 after:absolute after:bottom-[-2px] after:left-0 after:h-px after:w-0 after:bg-[var(--color-accent)] after:transition-all after:duration-200 hover:after:w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 ${
                    isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                  style={{ color: "var(--color-primary)" }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu button - only visible below md */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-stone-200/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 md:hidden"
          style={{ color: "var(--color-primary)" }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu panel - only visible when open and only on small screens */}
      <div
        className={`absolute left-0 right-0 top-full overflow-hidden transition-all duration-300 ease-out md:hidden ${
          mobileOpen ? "max-h-[80vh] opacity-100" : "hidden max-h-0 opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <ul
          className="border-t border-stone-200/80 px-4 py-4 shadow-lg"
          style={{
            backgroundColor: "var(--color-primary)",
            borderColor: "rgba(255,255,255,0.1)",
          }}
        >
          {navItems.map(({ label, href }) => {
            const isActive =
              pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMobile}
                  className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
