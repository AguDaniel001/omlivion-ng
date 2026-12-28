import { ServiceConfig } from "./types";

export const responsiveWebDesignConfig: ServiceConfig = {
  hero: {
    headline: "Responsive Web Design",
    imageName: "service-responsive-web-design",
    subheadline: "We design seamless experiences across every screen size.",
    description: "Our responsive, mobile-first approach keeps your brand looking sharp and working smoothly on every screen."
  },
  content: {
    mainContent: `Responsive web design is the practice of building one website that works beautifully across every device — phones, tablets, laptops, and large displays. It matters because your audience no longer visits from a single screen: a growing share of traffic arrives on mobile, and a site that looks polished on desktop but breaks on a phone is losing credibility with every visit. The problem it solves is inconsistency — the same business looking unprofessional, slow, or unusable depending on the device.

Our approach is mobile-first and fluid-minded. We design from the smallest screen outward, so the essential experience is nailed down before we expand to larger layouts. Typography, grids, imagery, and interactions are built to respond naturally to every viewport, and we make sure polished design never comes at the expense of speed or accessibility.

What is included in the work is a complete responsive system: mobile-first design, fluid grid layouts, adaptive UI components, touch-friendly interactions, cross-browser testing, and performance optimization. Every detail — from thumb-friendly targets on mobile to precision layouts on large screens — is considered so the experience feels consistent and engaging everywhere.

This is the standard we applied to brands like Vorelpay and Wave Trade, whose sites had to perform across every screen their customers use. Responsive web design works closely with Website Design, Website Development, and UI/UX Design, since the responsive behaviour is ultimately constructed from all three. If your site is letting you down on mobile, tell us which devices and pages are struggling and we will show you the fix.`,
    deliverables: [
      'Mobile-First Design',
      'Fluid Grid Layouts',
      'Adaptive UI Components',
      'Cross-Browser Testing',
      'Performance Optimization',
      'Touch-Friendly UX',
    ],
    related: [
      { name: 'UI/UX Design', href: '/ui-ux-design' },
      { name: 'Website Development', href: '/website-development' },
      { name: 'Website Design', href: '/website-design' },
    ]
  },
  recentWork: {
    projects: [
      {
        id: "vorelpay",
        title: "Vorelpay",
        subtitle: "Corporate Website",
        imageName: "portfolio-vorelpay",
        imageAlt: "Vorelpay Corporate Website Showcase",
      },
      {
        id: "wavetradeacademy",
        title: "Wave Trade",
        subtitle: "Corporate Website",
        imageName: "portfolio-wavetradeacademy",
        imageAlt: "Wave Trade Academy Corporate Website Showcase",
      },
    ]
  }
};
