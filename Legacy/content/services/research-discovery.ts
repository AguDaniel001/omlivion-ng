import { ServiceConfig } from "./types";

export const researchDiscoveryConfig: ServiceConfig = {
  hero: {
    headline: "Research & Discovery",
    imageName: "service-research-discovery",
    subheadline: "We conduct focused research to better understand your brand, audience, and market.",
    description: "Every project is design-driven and strategy-led. We begin with research to create a stronger foundation for design."
  },
  content: {
    mainContent: `Research and discovery is the phase where we build a genuine understanding of your brand, audience, and market before anything is designed. It is for businesses starting a new digital project, redesigning an existing site, or entering a market they do not fully understand yet — the kind of project where guessing would be expensive and getting it right depends on evidence. The problem it solves is wasted effort: design decisions made without research produce work that looks fine but misses the audience.

Our approach is design-driven and strategy-led, and it begins with this research phase. We immerse ourselves in your brand to understand your goals, then study your market, your audience, and your competitors to find the real opportunities. Everything we learn becomes the foundation the design is built on, so creative decisions are grounded rather than speculative.

The deliverables include brand immersion, market research, consumer insights, stakeholder insights, competitive analysis, and a review of trends and best practices. What you take away is not a pile of data but a clear picture of who you are serving and how to position yourself for them.

We have run this kind of discovery for brands like Bitana and Wave Trade, shaping projects on insights rather than assumptions. Research and discovery naturally feeds Insights & Analytics, Corporate Identity, and UI/UX Design, since a strong foundation makes every phase that follows sharper. If you are starting a project where getting the direction right matters, let us begin with research before a line is designed.`,
    deliverables: [
      'Brand Immersion',
      'Market Research',
      'Consumer Insights',
      'Stakeholder Insights',
      'Competitive Analysis',
      'Trends & Best Practices',
    ],
    related: [
      { name: 'Insights & Analytics', href: '/insights-analytics' },
      { name: 'Corporate Identity', href: '/corporate-identity' },
      { name: 'UI/UX Design', href: '/ui-ux-design' },
    ]
  },
  recentWork: {
    projects: [
      {
        id: "bitana",
        title: "Bitana",
        subtitle: "Corporate Website",
        imageName: "portfolio-bitana",
        imageAlt: "Bitana Corporate Website Showcase",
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
