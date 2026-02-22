import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.pageSeo.home.title,
  description: siteConfig.pageSeo.home.description,
  openGraph: {
    title: siteConfig.pageSeo.home.title,
    description: siteConfig.pageSeo.home.description,
    images: [siteConfig.openGraphImagePath],
  },
};

function buildLocalBusinessJsonLd() {
  const { business, openingHours, social } = siteConfig;
  const address = {
    "@type": "PostalAddress",
    streetAddress: business.address,
    addressLocality: business.suburb,
    addressCountry: "AU",
  };
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: siteConfig.seo.description,
    telephone: business.phone.replace(/\s/g, ""),
    email: business.email,
    address,
    openingHoursSpecification: openingHours.map(({ day, hours }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: hours === "Closed" ? undefined : hours.split("–")[0]?.trim(),
      closes: hours === "Closed" ? undefined : hours.split("–")[1]?.trim(),
    })).filter((o) => o.opens != null),
    sameAs: [social.instagram, social.facebook].filter(Boolean),
  };
  if (business.geo) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    };
  }
  return JSON.stringify(schema);
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`min-h-screen flex flex-col font-sans antialiased bg-stone-100 text-stone-800 ${playfair.variable} ${fontSans.variable}`}
        style={{
          ["--color-primary" as string]: siteConfig.colors.primary,
          ["--color-accent" as string]: siteConfig.colors.accent,
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
