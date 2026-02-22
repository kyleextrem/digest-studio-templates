import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/config";

export function Footer() {
  return (
    <footer
      className="mt-auto text-white border-t border-white/10"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Business info */}
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">
              {siteConfig.business.name}
            </p>
            <p className="mt-1 text-sm text-white/90">{siteConfig.business.tagline}</p>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>
                  {siteConfig.business.address}, {siteConfig.business.suburb}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
            <a
              href={`tel:${siteConfig.business.phone.replace(/\s/g, "")}`}
              className="transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
            >
              {siteConfig.business.phone}
            </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <a
                  href={`mailto:${siteConfig.business.email}`}
                  className="transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                >
                  {siteConfig.business.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{siteConfig.hoursSummary}</span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white/70">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-white/90 transition-colors duration-200 hover:text-white hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.links.menu}
                  className="text-sm text-white/90 transition-colors duration-200 hover:text-white hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.links.about}
                  className="text-sm text-white/90 transition-colors duration-200 hover:text-white hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.links.gallery}
                  className="text-sm text-white/90 transition-colors duration-200 hover:text-white hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.links.contact}
                  className="text-sm text-white/90 transition-colors duration-200 hover:text-white hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white/70">
              Follow us
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-200 hover:bg-[var(--color-accent)] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-200 hover:bg-[var(--color-accent)] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-white/15 pt-8 text-center text-sm text-white/70 sm:flex-row sm:justify-between sm:gap-4">
          <p>
            © {new Date().getFullYear()} {siteConfig.business.name}. All rights reserved.
          </p>
          <p>
            Site by{" "}
            <a
              href="https://digeststudio.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 transition-colors duration-200 hover:text-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]"
            >
              Digest Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
