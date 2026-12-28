/**
 * Centralized registry for Metadata (SEO & Social).
 * Follows the strategy defined in @content/seo/GeneralMetadata.md
 */

export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  useTemplate?: boolean;
  canonicalPath?: string;
  noindex?: boolean;
}

export const METADATA_CONFIG = {
  default: {
    title: "Omlivion",
    template: "%s | Omlivion",
    description: "Creative branding, website design, and digital experiences for modern businesses.",
    baseUrl: "https://omlivion.com",
    keywords: "branding, website design, digital agency, UI/UX design, next-gen B2B, creative agency",
    ogImage: "/og-home.png",
    locale: "en_US",
    siteName: "Omlivion",
    twitterHandle: "@omlivion",
  },
  pages: {
    home: {
      title: "Omlivion | Branding, Websites & Digital Experiences",
      description: "Omlivion creates memorable brands, modern websites, and digital experiences that help businesses grow online.",
      keywords: "branding agency, website design, digital experiences, business growth, omlivion",
      ogImage: "/og-home.png",
      useTemplate: false,
      canonicalPath: "/",
    },
    services: {
      title: "Web Design, Branding & Digital Services",
      description: "Website design, development, brand identity, UI/UX, SEO, content strategy, and more. Omlivion is a digital agency building modern business websites that drive results.",
      keywords: "brand identity, website development, UI/UX design, SEO services, motion graphics",
      canonicalPath: "/services",
    },
    work: {
      title: "Web Design & Branding Portfolio",
      description: "Explore Omlivion's portfolio of website design and branding projects for B2B, SaaS, fintech, and modern business brands.",
      keywords: "design portfolio, web design cases, branding examples, digital projects",
      canonicalPath: "/work",
    },
    about: {
      title: "About Omlivion — Digital Agency for Modern Brands",
      description: "Omlivion is a digital agency in Enugu, Nigeria designing and building modern websites, brands, and digital experiences for ambitious businesses.",
      keywords: "about omlivion, digital team, creative agency africa",
      canonicalPath: "/about",
    },
    contact: {
      title: "Contact a Web Design & Branding Agency",
      description: "Tell us about your website design, website development, or brand identity project. Contact the Omlivion team to get started.",
      keywords: "contact digital agency, hire designers, website project inquiry",
      canonicalPath: "/contact",
    },
    blog: {
      title: "Web Design & Digital Strategy Insights",
      description: "Expert insights on B2B website design, conversion, SaaS websites, website performance, and digital strategy from Omlivion.",
      keywords: "design blog, tech insights, branding articles, omlivion blog",
      canonicalPath: "/blog",
    },
    legal: {
      title: "Legal",
      description: "Company information, terms of use, privacy policy, cookies, and intellectual property for Omlivion.",
      keywords: "omlivion legal, terms of use, privacy policy, cookies policy",
      canonicalPath: "/legal",
      noindex: true,
    },
  },
  services: {
    "website-design": {
      title: "Website Design Services",
      description: "High-end website design for ambitious brands and B2B businesses. Omlivion designs marketing websites that attract traffic and convert visitors into customers.",
      keywords: "marketing websites, high-end web design, brand website",
    },
    "ui-ux-design": {
      title: "UI/UX Design Services",
      description: "User-focused UI/UX design that makes every interaction clear and intuitive. Omlivion designs digital products people enjoy using.",
      keywords: "UI design, UX design, user experience, digital product design",
    },
    "responsive-web-design": {
      title: "Responsive Web Design Services",
      description: "Mobile-first responsive web design that keeps your brand sharp on every screen. Omlivion builds sites that work beautifully on desktop, tablet, and mobile.",
      keywords: "responsive design, mobile friendly website, adaptive web design",
    },
    "website-development": {
      title: "Website Development Services",
      description: "High-performance website development with clean code, scalable architecture, and modern technology. Omlivion builds dependable digital foundations for your brand.",
      keywords: "web development, frontend development, performance optimization",
    },
    "corporate-identity": {
      title: "Brand Identity Design Services",
      description: "Distinctive brand identity and corporate identity design built to grow with your business. Omlivion creates brand systems that build trust and set you apart.",
      keywords: "corporate identity, brand identity, logo design, brand guidelines",
    },
    "insights-analytics": {
      title: "Analytics & Insights Services",
      description: "Data-driven web analytics, custom dashboards, and conversion tracking. Omlivion turns your data into useful business intelligence and actionable insights.",
      keywords: "data analytics, user insights, business intelligence",
    },
    "motion-graphics": {
      title: "Motion Graphics Services",
      description: "Motion graphics, brand animation, and product explainers that bring your brand to life. Omlivion creates engaging animation that communicates clearly.",
      keywords: "motion design, 2D animation, brand motion",
    },
    "research-discovery": {
      title: "Research & Discovery Services",
      description: "Strategic research and discovery that builds a stronger foundation for your digital project. Omlivion researches your brand, audience, and market before designing.",
      keywords: "market research, product discovery, digital strategy",
    },
    "seo-services": {
      title: "SEO Services",
      description: "Strategic SEO services combining technical SEO, on-page optimization, and content relevance to drive sustainable organic growth and quality traffic.",
      keywords: "search engine optimization, organic growth, SEO strategy",
    },
    "content-strategy": {
      title: "Content Strategy Services",
      description: "Content strategy that shapes how people understand your brand. Omlivion builds content architectures that improve storytelling and drive conversion.",
      keywords: "content planning, content marketing, digital storytelling",
    },
  }
} as const;

export type MetadataConfig = typeof METADATA_CONFIG;
export type PageKey = keyof typeof METADATA_CONFIG.pages;
export type ServiceKey = keyof typeof METADATA_CONFIG.services;
