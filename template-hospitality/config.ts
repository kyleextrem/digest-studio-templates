/**
 * Digest Studio - Hospitality Template Configuration
 * Single source of truth for the entire site.
 * All components must import from this file — never hardcode business details.
 */

// ─── Type definitions ─────────────────────────────────────────────────────

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  suburb: string;
  /** Geo coordinates for LocalBusiness schema (placeholder e.g. Newcastle CBD) */
  geo?: GeoCoordinates;
}

export interface BrandColors {
  primary: string;
  accent: string;
}

export interface HeroContent {
  /** Short location label above headline (e.g. "Newcastle CBD") */
  suburbLabel: string;
  /** Path to hero background image in public/ (e.g. "/images/hero.jpg") */
  backgroundImagePath: string;
  headline: string;
  subheadline: string;
  ctaText: string;
}

export interface OpeningHoursEntry {
  day: string;
  hours: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
}

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export interface MenuConfig {
  categories: MenuCategory[];
}

export interface SeoConfig {
  title: string;
  description: string;
}

export interface NavLinks {
  about: string;
  menu: string;
  gallery: string;
  contact: string;
}

export interface AboutContent {
  heroImagePath: string;
  storyParagraphs: string[];
  values: { title: string; text: string }[];
}

export interface HomeContent {
  aboutSnippet: string;
  aboutImagePath: string;
}

export interface PageSeo {
  home: { title: string; description: string };
  menu: { title: string; description: string };
  about: { title: string; description: string };
  gallery: { title: string; description: string };
  contact: { title: string; description: string };
}

export interface SiteConfig {
  business: BusinessInfo;
  colors: BrandColors;
  hero: HeroContent;
  openingHours: OpeningHoursEntry[];
  hoursSummary: string;
  social: SocialLinks;
  menu: MenuConfig;
  googleMapsEmbedUrl: string;
  seo: SeoConfig;
  openGraphImagePath: string;
  links: NavLinks;
  about: AboutContent;
  home: HomeContent;
  pageSeo: PageSeo;
}

// ─── Site configuration (Newcastle café placeholder) ───────────────────────

export const siteConfig: SiteConfig = {
  business: {
    name: "The Laneway",
    tagline: "Specialty coffee and honest food on Hunter Street",
    phone: "(02) 4925 8832",
    email: "hello@thelaneway.com.au",
    address: "47 Hunter Street",
    suburb: "Newcastle NSW 2300",
    geo: { latitude: -32.9283, longitude: 151.7817 },
  },

  colors: {
    primary: "#6B4423",
    accent: "#C9A227",
  },

  hero: {
    suburbLabel: "Newcastle NSW",
    // Use Unsplash as temporary stand-in; replace with /images/hero.jpg when you have a local image
    backgroundImagePath:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80",
    headline: "Your corner of Hunter Street",
    subheadline:
      "House-roasted coffee, seasonal brunch, and a warm welcome every morning. Drop in or book a table.",
    ctaText: "View our menu",
  },

  openingHours: [
    { day: "Monday", hours: "7:00 am – 3:00 pm" },
    { day: "Tuesday", hours: "7:00 am – 3:00 pm" },
    { day: "Wednesday", hours: "7:00 am – 3:00 pm" },
    { day: "Thursday", hours: "7:00 am – 4:00 pm" },
    { day: "Friday", hours: "7:00 am – 4:00 pm" },
    { day: "Saturday", hours: "8:00 am – 2:00 pm" },
    { day: "Sunday", hours: "8:00 am – 2:00 pm" },
  ],

  hoursSummary: "Mon–Wed 7am–3pm · Thu–Fri 7am–4pm · Sat–Sun 8am–2pm",

  social: {
    instagram: "https://instagram.com/thelanewaynewy",
    facebook: "https://facebook.com/thelanewaynewy",
  },

  menu: {
    categories: [
      {
        name: "Coffee & Drinks",
        items: [
          { name: "House blend espresso", description: "Our signature roast, smooth and full-bodied.", price: "4.50" },
          { name: "Single origin filter", description: "Rotating single-origin beans, batch brewed.", price: "6.00" },
          { name: "Chai latte / Hot chocolate", description: "Spiced chai or rich house-made chocolate.", price: "5.50" },
        ],
      },
      {
        name: "Breakfast & Brunch",
        items: [
          { name: "Smashed avo on sourdough", description: "Ripe avocado, lime, chilli, feta on toasted sourdough.", price: "18.00" },
          { name: "Full breakfast (eggs, bacon, mushrooms)", description: "Two eggs your way, bacon, mushrooms, tomato, toast.", price: "22.00" },
          { name: "Granola, yoghurt, seasonal fruit", description: "House granola, natural yoghurt, honey, seasonal fruit.", price: "16.00" },
        ],
      },
      {
        name: "Lunch & Sweets",
        items: [
          { name: "Reuben on rye", description: "Pastrami, sauerkraut, Swiss, thousand island on rye.", price: "19.00" },
          { name: "Seasonal salad bowl", description: "Greens, grains, roasted veg, choice of protein.", price: "17.00" },
          { name: "Banana bread with mascarpone", description: "Warm house banana bread, whipped mascarpone.", price: "12.00" },
        ],
      },
    ],
  },

  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2920.0!2d151.78!3d-32.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b73141e2d2f0001%3A0x0!2sHunter%20Street%2C%20Newcastle%20NSW!5e0!3m2!1sen!2sau!4v1",

  seo: {
    title: "The Laneway | Specialty Coffee & Brunch on Hunter Street, Newcastle",
    description:
      "Specialty coffee and honest food in Newcastle. Open for breakfast and brunch at 47 Hunter Street. House-roasted beans, seasonal menu, no bookings required for small groups.",
  },

  openGraphImagePath: "/images/og-image.jpg",

  links: {
    about: "/about",
    menu: "/menu",
    gallery: "/gallery",
    contact: "/contact",
  },

  about: {
    heroImagePath: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80",
    storyParagraphs: [
      "The Laneway started with a simple idea: a neighbourhood spot where the coffee is serious and the welcome is warm. We opened on Hunter Street in 2019, in a little lane that felt like a secret.",
      "We roast our own beans and keep the menu seasonal — whatever’s good at the market finds its way onto the board. Breakfast and brunch are what we do best: generous plates, honest ingredients, no fuss.",
      "Whether you’re in for a quick flat white or a long weekend brunch, we’re glad you’re here. Drop in, say g’day, and make yourself at home.",
    ],
    values: [
      { title: "Local first", text: "We source from Hunter producers where we can and keep our supply chain short and traceable." },
      { title: "Seasonal & simple", text: "Menus change with the seasons. We’d rather do a few things really well than stretch ourselves thin." },
      { title: "Community", text: "We’re here for the regulars, the first-timers, and everyone in between. This is your corner too." },
    ],
  },

  home: {
    aboutSnippet: "We’re a specialty coffee and brunch spot on Hunter Street — house-roasted beans, seasonal menus, and a warm welcome every morning. No bookings needed for small groups; just drop in.",
    aboutImagePath: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80",
  },

  pageSeo: {
    home: {
      title: "The Laneway | Specialty Coffee & Brunch in Newcastle NSW",
      description: "Specialty coffee and honest food in Newcastle NSW. Open for breakfast and brunch at 47 Hunter Street. House-roasted beans, seasonal menu, no bookings required for small groups.",
    },
    menu: {
      title: "Menu | The Laneway",
      description: "View our coffee, breakfast, brunch and lunch menu. House blend, single origin, smashed avo, full breakfast, salads and more at The Laneway, Hunter Street Newcastle.",
    },
    about: {
      title: "About Us | The Laneway",
      description: "The story behind The Laneway — specialty coffee and brunch on Hunter Street, Newcastle. Local, seasonal and community-focused.",
    },
    gallery: {
      title: "Gallery | The Laneway",
      description: "Photos of our café, coffee, food and the Hunter Street neighbourhood. The Laneway, Newcastle.",
    },
    contact: {
      title: "Contact | The Laneway",
      description: "Find us at 47 Hunter Street, Newcastle. Opening hours, phone, email and map. Get in touch or drop in for coffee and brunch.",
    },
  },
};
