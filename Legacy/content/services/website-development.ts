import { ServiceConfig } from "./types";

export const websiteDevelopmentConfig: ServiceConfig = {
  hero: {
    headline: "Website Development",
    imageName: "service-website-development",
    subheadline: "We build high-performance digital foundations for your brand and its growth.",
    description: "Our development team turns strong designs into reliable digital products through clean code, scalable architecture, and modern technology."
  },
  content: {
    mainContent: `Website development is the engineering that turns great design into a working product — the code, architecture, and systems behind the interface that make a site fast, secure, and dependable. It is for businesses that need more than a working page: companies whose sites are slow, fragile, or hard to update, or whose ambitions have outgrown the platform they are currently on. The problem it solves is the gap between how a site looks and how it actually performs under real traffic.

Our development team builds modern, scalable foundations using current frameworks and platforms. We focus on clean code, strong performance, and maintainability from the start, so the site does not become a liability the moment it needs to grow. We also handle the integrations that make a site functional rather than just presentable — custom CMS for editing, APIs for connecting systems, and front-end work that faithfully realises the design.

The deliverables include front-end development, back-end integration, a custom CMS where needed, API development, performance optimization, and security hardening. Throughout, we make architectural and tooling decisions that keep the site fast to load, safe to operate, and straightforward to maintain long after launch.

We build for brands like Luminess and Wave Trade, where the technical foundation had to support real audiences without compromising quality. Website development is usually paired with Responsive Web Design, SEO Services, and Insights & Analytics to make sure the finished site is fast, findable, and measurable. If your current site is holding you back technically, our team would welcome a conversation about what it should be instead.`,
    deliverables: [
      'Front-end Development',
      'Back-end Integration',
      'Custom CMS',
      'API Development',
      'Performance Optimization',
      'Security Hardening',
    ],
    related: [
      { name: 'Responsive Web Design', href: '/responsive-web-design' },
      { name: 'SEO Services', href: '/seo-services' },
      { name: 'Insights & Analytics', href: '/insights-analytics' },
    ]
  },
  recentWork: {
    projects: [
      {
        id: "luminess",
        title: "Luminess",
        subtitle: "Corporate Website",
        imageName: "portfolio-luminess",
        imageAlt: "Luminess Corporate Website Showcase",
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
