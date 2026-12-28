import { ServiceConfig } from "./types";

export const insightsAnalyticsConfig: ServiceConfig = {
  hero: {
    headline: "Insights & Analytics",
    imageName: "service-insights-analytics",
    subheadline: "We turn data into useful business intelligence.",
    description: "Our analytics team helps you measure performance, understand behavior, and improve your digital presence."
  },
  content: {
    mainContent: `Insights and analytics is the practice of measuring how your website and digital channels actually perform, then turning that data into decisions you can act on. It is for businesses that are running a website, marketing, or product without really knowing what is working, or that have data but no clear read on what it means. The problem it solves is guesswork — when decisions about design, content, and budget are made on assumption instead of evidence.

We start by setting up reliable tracking so the numbers you see can be trusted, then build custom dashboards that reveal how your audience behaves in real time. Our approach combines technical accuracy with strategic thinking. We do not stop at reporting numbers; we interpret what they mean, uncover growth opportunities, and give you practical recommendations for improving performance across your channels.

The deliverables include analytics setup, custom dashboards, conversion tracking, user behavior analysis, performance reporting, and SEO insights. Because every recommendation is tied to a measurable outcome, you always know what changed and why.

We have applied this approach to brands like Vorelpay and Wave Trade, giving their teams visibility into how their sites perform beyond vanity metrics. Insights and analytics works closely with SEO Services, Content Strategy, and UI/UX Design — since knowing what your audience does is the starting point for improving it. If you are flying partly blind on your digital performance, our team would be glad to help you see it clearly.`,
    deliverables: [
      'Analytics Setup',
      'Custom Dashboards',
      'Conversion Tracking',
      'User Behavior Analysis',
      'Performance Reporting',
      'SEO Insights',
    ],
    related: [
      { name: 'SEO Services', href: '/seo-services' },
      { name: 'Content Strategy', href: '/content-strategy' },
      { name: 'UI/UX Design', href: '/ui-ux-design' },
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
