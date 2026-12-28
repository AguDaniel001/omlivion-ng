
# Omlivion — Website

The Omlivion website: a conversion-focused site for **Omlivion**, a Nigerian digital agency based in Enugu. Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4 and GSAP.

## Current status

The repo is a **hybrid, mid-migration build**:

- `app/` is the new App Router shell (layout, metadata, routes, styles).
- The home page sections, footer, case-study pages, shared UI and email templates are still imported from `Legacy/` through the `@/*` path-alias fallback (see [How the hybrid works](#how-the-hybrid-works)).
- Several rewrite-only components and stylesheets from an earlier single-page pass still sit at the top level but are no longer mounted.
- `npm run typecheck`, `npm run lint` and `npm run build` all pass. The production build emits:

  ```
  ○ /                      ○ /audit          ○ /privacy
  ○ /_not-found            ○ /sitemap.xml    ƒ /api/contact
  ● /work/[slug]           → /work/wavetradeacademy, /work/bitana,
                             /work/vorelpay, /work/luminess
  ```

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
npm run typecheck
```

### Environment

The contact form posts to `/api/contact`, which sends email through [Resend](https://resend.com). Create `.env.local` (not committed) with:

| Variable           | Required | Purpose                                                                                    |
| ------------------ | -------- | ------------------------------------------------------------------------------------------ |
| `RESEND_API_KEY` | Yes      | Resend API key. Without it `/api/contact` returns 500 "Email service is not configured." |
| `CONTACT_EMAIL`  | No       | Inbox for project enquiries. Defaults to `hello@omlivion.com`.                           |

Sending is hardcoded from `Omlivion <hello@omlivion.com>`; the visitor gets a confirmation email after the internal notification succeeds.

Copy `.env.example` to `.env.local` for local development. Keep the Resend key server-side; do not use a `NEXT_PUBLIC_` prefix.

## Deploy to Vercel

Import this project into Vercel from its Git repository and keep the project root as the Root Directory. Vercel detects Next.js automatically; the existing `npm run build` script and default Next.js output are sufficient, so no custom `vercel.json` or output directory is needed.

Before deploying to production:

1. Add `RESEND_API_KEY` to the Vercel project's Production environment variables. Add `CONTACT_EMAIL` only if enquiries should go to a different inbox.
2. Add `ng.omlivion.com` under **Project Settings → Domains**. Create the DNS record using the target Vercel displays for that domain (normally a CNAME for the `ng` subdomain), then wait for domain verification and TLS provisioning.
3. Verify `omlivion.com` in Resend and publish the SPF/DKIM records Resend provides so confirmation emails can be sent from `hello@omlivion.com`.
4. Trigger a production deployment and verify the site, `/sitemap.xml`, and the contact form.

The canonical URL, Open Graph base URL and sitemap use `https://ng.omlivion.com`.

## Routes

| Route            | Source                                                      | Notes                                                                                                                                                                                                       |
| ---------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | `app/page.tsx` → `components/legacy-home-sections.tsx` | Client-rendered home page: Hero, Brands, Selected Work, Quote (`#about`), What We Do (`#services`), Free Audit offer, Process (`#process`), Testimonials (`#testimonials`), Contact (`#contact`). |
| `/work/[slug]` | `app/work/[slug]/page.tsx`                                | Static case studies from `Legacy/content/work` (`wavetradeacademy`, `bitana`, `vorelpay`, `luminess`).                                                                                            |
| `/audit`       | `app/audit/page.tsx`                                      | Free online presence audit page; embeds a Tally form (`tally.so/r/4ajEZo`).                                                                                                                               |
| `/privacy`     | `app/privacy/page.tsx`                                    | Privacy policy.                                                                                                                                                                                             |
| `/api/contact` | `app/api/contact/route.ts`                                | POST handler: validates fields, ignores honeypot `website` submissions, sends internal notification + visitor confirmation via Resend using templates in `Legacy/lib/email-templates`.                  |
| `/sitemap.xml` | `app/sitemap.ts`                                          | Home, `/privacy`, `/audit` and every `/work/[slug]`.                                                                                                                                                  |
| 404              | `app/not-found.tsx`                                       | Custom not-found page.                                                                                                                                                                                      |

Globally mounted in `app/layout.tsx`: `SiteNav` (top-level port of the legacy header with scroll theme detection and full-screen overlay menu), the legacy `Footer`, a floating WhatsApp button (`components/whatsapp-fab.tsx`), skip link, local fonts (Neue Plak + Montserrat) and JSON-LD (`ProfessionalService`, `WebSite`, `FAQPage`). Metadata, Open Graph/Twitter tags, icons and web manifest are also defined there.

## How the hybrid works

`tsconfig.json` maps `@/*` to `./*` first, then `./Legacy/*`. A top-level file wins when it exists; otherwise the import falls through to `Legacy/`:

- **Top-level (new):** `@/lib/content`, `@/lib/fonts`, `@/lib/gsap`, `@/components/icons`, `@/components/site-nav`, `@/components/whatsapp-fab`, `@/hooks/use-theme-detection`, `@/hooks/use-animation-settings`, `@/hooks/use-nav-*`.
- **Legacy (resolved by fallback):** `@/components/ui/*`, `@/components/layout`, `@/components/composite/*`, `@/components/sections/*`, `@/content/*`, `@/lib/email-templates`, `@/lib/utils/*`, `@/hooks/useHeroAnimation` and the other legacy animation hooks.

Styling: `app/layout.tsx` imports, in order, `app/globals.css`, `Legacy/app/globals.css` (which pulls in Tailwind v4 and the legacy theme/base), `Legacy/app/app.css`, `app/styles/legacy-hero-nav.css` and `app/styles/chrome.css`.

Tooling: ESLint ignores `Legacy/**`. `tsconfig.json` lists `Legacy` under `exclude` and only includes the top-level folders, but modules imported from `Legacy/` are still type-checked and bundled by `tsc` and `next build`.

## Structure

```
app/
  layout.tsx             Root layout, fonts, metadata, JSON-LD, SiteNav/Footer/WhatsApp FAB
  page.tsx               Home page → LegacyHomeSections
  globals.css            New design tokens/base styles
  styles/                legacy-hero-nav.css + chrome.css (used); contact.css,
                         testimonials-faq.css, why-process.css, work-services.css (unused)
  api/contact/route.ts   Resend contact endpoint
  audit/page.tsx         Tally audit form
  privacy/page.tsx       Privacy policy
  work/[slug]/page.tsx   Case study pages
  sitemap.ts             Sitemap
  not-found.tsx          404 page
components/              Active: site-nav, nav-logo/actions/link/overlay, underline-button,
                         whatsapp-fab, icons, legacy-home-sections, legacy-site-footer,
                         legacy-buttons
                         Unused rewrite leftovers: contact, faq, hero, logo-marquee,
                         process, services, site-footer, social-links, testimonials,
                         why-us, work, section-heading, reveal
hooks/                   Active: use-theme-detection, use-animation-settings,
                         use-nav-link-animation, use-nav-overlay-animation
                         (plus unused use-hero-animation)
lib/
  content.ts             Site facts, socials, services, FAQs, WhatsApp/mailto helpers
  fonts.ts               Local Neue Plak + Montserrat setup
  gsap.ts                GSAP plugin registration and custom eases
  animation-settings.ts  Motion preference helpers
Legacy/
  app/                   Legacy globals.css / app.css (imported) and old app shell (not mounted)
  components/            Legacy UI kit, layout primitives and page sections
  content/               Work case-study configs + link registry
  hooks/                 Legacy GSAP animation hooks
  lib/                   Legacy utils, gsap config/animations, email templates
  pages/                 Previous Pages Router routes (not served)
  contentlayer.config.ts Old Contentlayer config
  reference/             Original copy and reference docs
public/                  Images, logos, fonts, lottie files, og-home.png, icons, manifest
```

## Editing content

- **Home page sections:** copy is mostly hard-coded in each section under `Legacy/components/sections/main/…`. Brand logos live in `BrandSection.tsx`; selected work in `Legacy/components/sections/main/work/WorkGrid.tsx`.
- **Case studies:** titles, text blocks, media and display names are in `Legacy/content/work/*.ts` (registered in `index.ts`); fonts/palettes/screenshots are served from `public/assets/images/work/`.
- **Shared links / phone / email / address:** `Legacy/content/registry/links.ts` for legacy links, and `lib/content.ts` for layout, SEO, JSON-LD, privacy, WhatsApp and sitemap data. The two overlap and can drift — update both where relevant.
- **Services shown in "What we do":** `services` in `lib/content.ts`.
- **Contact form:** UI in `Legacy/components/sections/main/contact/ContactForm.tsx` (drafts saved to `localStorage`), sending to `app/api/contact/route.ts`; email HTML in `Legacy/lib/email-templates/`.
- **Footer and overlay menu links:** `Legacy/components/sections/footer/Footer.tsx` and `components/nav-overlay.tsx`.
- **WhatsApp number:** `site.whatsapp.number` in `lib/content.ts` (also `phones.whatsapp` in the legacy link registry).

## Known gaps / next steps

- **Dead nav links:** the footer still points to `/work`, `/services`, `/about`, `/blog`, `/contact` and `/legal`, none of which exist as routes (only `/privacy` does). The overlay menu and header CTA point at `/` anchors and work.
- **No `/work` index page:** only the four `/work/[slug]` case studies exist. The home grid features three projects (`WORK_PROJECTS`), while `WORK_CONFIG` also has `luminess`.
- **Unused rewrite code:** the top-level showcase components (`contact`, `faq`, `hero`, `process`, `services`, `testimonials`, `why-us`, `work`, `site-footer`, `logo-marquee`, `social-links`, `section-heading`, `reveal`) and four `app/styles/*.css` files are not mounted. Either finish that port or delete them.
- **Legacy app shell not mounted:** smooth scrolling, custom cursor, page progress bar and page indicator from `Legacy/app/app.tsx` are not used by the current layout.
- **Content duplication:** `lib/content.ts` and `Legacy/content/registry` both define contact details and links.
- **Legacy dependencies:** `contentlayer`, `next-contentlayer` and MDX are only referenced by archived `Legacy/pages` / `Legacy/contentlayer.config.ts`, not by the active app.
- **Environment:** `.env.example` documents the variables; configure `RESEND_API_KEY` before relying on the contact form.
  "# omlivion-ng"
