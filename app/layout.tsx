import type { Metadata, Viewport } from "next";
import { montserrat, neuePlak } from "@/lib/fonts";
import { faqs, services, site, socials } from "@/lib/content";
import SiteNav from "@/components/site-nav";
import LegacySiteFooter from "@/components/legacy-site-footer";
import WhatsAppFab from "@/components/whatsapp-fab";
import "./globals.css";
import "../Legacy/app/globals.css";
import "../Legacy/app/app.css";
import "./styles/legacy-hero-nav.css";
import "./styles/chrome.css";

const pageTitle =
  "Omlivion — Web Design & Digital Agency in Enugu, Nigeria";
const pageDescription =
  "Omlivion is a Nigerian digital agency in Enugu delivering web design and development, business branding, Google visibility and AI search optimisation for businesses across Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageTitle,
    template: "%s | Omlivion",
  },
  description: pageDescription,
  applicationName: "Omlivion",
  keywords: [
    "web design Enugu",
    "website designer Nigeria",
    "digital agency Nigeria",
    "digital agency Enugu",
    "branding agency Enugu",
    "web development Nigeria",
    "Google Business Profile optimization",
    "AI search optimization Nigeria",
    "Omlivion",
  ],
  authors: [{ name: "Omlivion", url: site.url }],
  creator: "Omlivion",
  publisher: "Omlivion",
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "Omlivion",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/og-home.png",
        width: 1997,
        height: 1080,
        alt: "Omlivion — Making businesses impossible to overlook",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og-home.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F1E7",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: "Omlivion",
      alternateName: "Omlivion Digital Agency",
      url: site.url,
      logo: `${site.url}/assets/images/logo/omlivion-logo-dark.png`,
      image: `${site.url}/og-home.png`,
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      telephone: "+2349133871179",
      priceRange: "₦₦",
      address: {
        "@type": "PostalAddress",
        streetAddress: "77 Chime Avenue, Mr Biggs Busstop, New Haven",
        addressLocality: "Enugu",
        addressRegion: "Enugu State",
        addressCountry: "NG",
      },
      areaServed: site.cities.map((city) => ({ "@type": "City", name: city })),
      sameAs: socials.map((social) => social.href),
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+2349133871179",
          contactType: "sales",
          email: site.email,
          availableLanguage: ["English"],
          areaServed: "NG",
        },
      ],
      knowsAbout: [
        "Web design and development",
        "SEO and Google visibility",
        "AI search and recommendation optimisation",
        "Business branding",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital services for Nigerian businesses",
        itemListElement: services.map((service, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            provider: { "@id": `${site.url}/#business` },
            areaServed: "Nigeria",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: "Omlivion",
      inLanguage: "en-NG",
      publisher: { "@id": `${site.url}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NG"
      className={`${neuePlak.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body id="top" suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <main id="main-content">{children}</main>
        <LegacySiteFooter />
        <WhatsAppFab />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
