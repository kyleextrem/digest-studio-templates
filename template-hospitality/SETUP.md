# Client onboarding checklist

Step-by-step guide for handing over the hospitality template to a client. Complete each section before going live.

---

## 1. Update `config.ts`

All business details live in **`config.ts`**. Do not hardcode business information in components or pages.

### Business details
- [ ] **`siteConfig.business.name`** — Business name
- [ ] **`siteConfig.business.tagline`** — Short tagline (e.g. for hero and footer)
- [ ] **`siteConfig.business.phone`** — Phone number (format: `(02) XXXX XXXX` or similar)
- [ ] **`siteConfig.business.email`** — Contact email
- [ ] **`siteConfig.business.address`** — Street address
- [ ] **`siteConfig.business.suburb`** — Suburb and state/postcode (e.g. `Newcastle NSW 2300`)
- [ ] **`siteConfig.business.geo`** — Optional: `{ latitude, longitude }` for LocalBusiness schema (get from Google Maps)

### Brand
- [ ] **`siteConfig.colors.primary`** — Primary brand colour (hex, e.g. `#6B4423`)
- [ ] **`siteConfig.colors.accent`** — Accent colour (hex, e.g. `#C9A227`)

### Hero (homepage)
- [ ] **`siteConfig.hero.suburbLabel`** — Location label above headline (e.g. `Newcastle NSW`)
- [ ] **`siteConfig.hero.backgroundImagePath`** — Path to hero image (see [Replace placeholder images](#2-replace-placeholder-images))
- [ ] **`siteConfig.hero.headline`** — Main headline
- [ ] **`siteConfig.hero.subheadline`** — Supporting line
- [ ] **`siteConfig.hero.ctaText`** — CTA button text (e.g. `View our menu`)

### Opening hours
- [ ] **`siteConfig.openingHours`** — Array of `{ day: "Monday", hours: "7:00 am – 3:00 pm" }` (use `"Closed"` when closed)
- [ ] **`siteConfig.hoursSummary`** — One-line summary for footer (e.g. `Mon–Wed 7am–3pm · Thu–Fri 7am–4pm`)

### Social
- [ ] **`siteConfig.social.instagram`** — Full Instagram URL
- [ ] **`siteConfig.social.facebook`** — Full Facebook URL

### Menu
- [ ] **`siteConfig.menu.categories`** — Replace with client menu: array of `{ name: "Category", items: [ { name, description?, price } ] }`

### About page
- [ ] **`siteConfig.about.heroImagePath`** — About page hero image path or URL
- [ ] **`siteConfig.about.storyParagraphs`** — Array of 2–3 story paragraphs
- [ ] **`siteConfig.about.values`** — Array of `{ title, text }` (e.g. 3 values)

### Home page
- [ ] **`siteConfig.home.aboutSnippet`** — Short “about” text for homepage 2-column section
- [ ] **`siteConfig.home.aboutImagePath`** — Image for that section

### SEO & meta
- [ ] **`siteConfig.seo.title`** — Default SEO title
- [ ] **`siteConfig.seo.description`** — Default meta description
- [ ] **`siteConfig.pageSeo`** — Per-page `title` and `description` for: `home`, `menu`, `about`, `gallery`, `contact`
- [ ] **`siteConfig.openGraphImagePath`** — Path to OG image (e.g. `/images/og-image.jpg`)

### Maps
- [ ] **`siteConfig.googleMapsEmbedUrl`** — Google Maps embed URL (from Google Maps → Share → Embed)

---

## 2. Replace placeholder images

Placeholder images (including Unsplash URLs in config) should be replaced with the client’s assets.

- [ ] **Hero image** — Add image to `public/images/` (e.g. `hero.jpg`) and set `siteConfig.hero.backgroundImagePath` to `/images/hero.jpg`
- [ ] **About hero** — Add image and set `siteConfig.about.heroImagePath`
- [ ] **Home about snippet** — Set `siteConfig.home.aboutImagePath` to client image path or URL
- [ ] **Open Graph image** — Add `public/images/og-image.jpg` (recommended 1200×630) and set `siteConfig.openGraphImagePath` to `/images/og-image.jpg`
- [ ] **Gallery** — Replace placeholder image URLs in `app/gallery/page.tsx` (or wire to a list from config) and add real images under `public/images/` as needed

---

## 3. Update content

- [ ] **About page** — Story and values are driven by `config.ts`; team section is a placeholder — replace with team bios/photos or remove
- [ ] **Contact form** — Form is client-side only; wire submit to client’s backend, email service, or form provider (e.g. Formspree, Netlify Forms)
- [ ] **Featured menu (homepage)** — Uses first item from each of the first three menu categories; adjust in code if a different selection is needed
- [ ] **Gallery preview (homepage)** — Uses four placeholder images; replace with client images or config-driven list

---

## 4. Environment and build

- [ ] Copy **`.env.example`** to **`.env.local`**
- [ ] Set **`NEXT_PUBLIC_SITE_URL`** to the production URL (e.g. `https://clientdomain.com`) for sitemap, robots, and Open Graph
- [ ] Add **`NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`** only if you add map features that need it (embed iframe does not require it)
- [ ] Run **`npm run build`** and fix any TypeScript or build errors
- [ ] Run **`npm run start`** locally and click through every page and key link

---

## 5. Deploy to Vercel

- [ ] Push the project to GitHub (or your Git provider)
- [ ] In [Vercel](https://vercel.com), import the repository and create a project
- [ ] Set **Environment variable**: `NEXT_PUBLIC_SITE_URL` = production URL (e.g. `https://clientdomain.com`)
- [ ] Deploy and confirm the production URL loads correctly
- [ ] Test internal links, contact form (if wired), and map embed
- [ ] Check **`/sitemap.xml`** and **`/robots.txt`** on the production URL (they use `NEXT_PUBLIC_SITE_URL` or Vercel URL)

---

## 6. Google Search Console

- [ ] In [Google Search Console](https://search.google.com/search-console), add the property (URL prefix or domain)
- [ ] Verify ownership (HTML file, meta tag, DNS, or Google Analytics)
- [ ] Submit the sitemap: **`https://[production-domain]/sitemap.xml`**
- [ ] Optionally request indexing for the homepage and main pages

---

## Quick reference

| Item              | Location / note                                      |
|-------------------|------------------------------------------------------|
| All business data | `config.ts` only                                    |
| Internal links    | Use Next.js `<Link href={siteConfig.links.xxx}>`     |
| Metadata          | Each page exports `metadata` from `siteConfig.pageSeo` |
| Sitemap           | Auto-generated in `app/sitemap.ts`                  |
| Robots            | `app/robots.ts` (and optional `public/robots.txt`)  |
| LocalBusiness SEO | JSON-LD in `app/layout.tsx` from `siteConfig`       |

After completing this checklist, the site is ready for client review and launch.
