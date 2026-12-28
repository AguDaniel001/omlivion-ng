import { ServiceConfig } from "./types";

export const seoServicesConfig: ServiceConfig = {
  hero: {
    headline: "SEO Services",
    imageName: "service-seo-services",
    subheadline: "We increase your visibility where it matters.",
    description: "Our strategic approach to SEO combines technical strength with relevant content to drive sustainable growth and better-quality traffic."
  },
  content: {
    mainContent: `SEO services is the practice of making your business visible to the people already searching for what you offer — improving how search engines understand your site so the right audience can find you. It is for businesses that are getting traffic from the wrong sources, or barely any traffic at all, and that want to be found by buyers at the moment they are actively looking. The problem it solves is invisibility in search: a great website is wasted if the people who need it never see it.

Our approach treats SEO as more than keywords. We take a broad view of search, improving site architecture, technical performance, content authority, and user experience together — because search engines reward the clearest and most useful answer, not the most repeated phrase. We keep pace with changes in search so your brand remains visible and competitive as the landscape evolves.

The deliverables you receive include a technical SEO audit, keyword research, on-page optimization, content strategy, backlink analysis, and local SEO. Our focus is sustainable, long-term growth that creates measurable business value and strengthens your brand authority rather than chasing short-lived rankings.

We have applied this kind of work for brands like Luminess and Wave Trade, helping their sites rank and attract quality traffic. SEO services pairs naturally with Insights & Analytics, Content Strategy, and Website Development, since visibility depends on content, measurement, and technical health working together. If you want to be found by the right customers, our team can show you exactly what is standing in the way.`,
    deliverables: [
      'Technical SEO Audit',
      'Keyword Research',
      'On-Page Optimization',
      'Content Strategy',
      'Backlink Analysis',
      'Local SEO',
    ],
    related: [
      { name: 'Insights & Analytics', href: '/insights-analytics' },
      { name: 'Content Strategy', href: '/content-strategy' },
      { name: 'Website Development', href: '/website-development' },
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
