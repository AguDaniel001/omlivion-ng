import { ServiceConfig } from "./types";

export const contentStrategyConfig: ServiceConfig = {
  hero: {
    headline: "Content Strategy",
    imageName: "service-content-strategy",
    subheadline: "The user journey shapes how we plan, design, and build digital experiences.",
    description: "Bring your marketing efforts together with a clear, practical content strategy."
  },
  content: {
    mainContent: `Content strategy is the discipline of shaping the text, imagery, and video that tell people what your company is, what you offer, and why you exist - then organising it to drive engagement and conversion. It is for businesses whose websites are crowded, unclear, or unconvincing, and for teams that struggle to communicate the value of what they sell. The problem it solves is confusion: when visitors cannot quickly grasp what a business does, they leave - and often the content, not the design, is the reason.

We bring content strategy into the design process from the very start rather than bolting it on at the end. We review your current website and the content within it to identify clearer ways to communicate your products, services, and purpose, then shape a content architecture around the path a buyer actually takes. Better product and brand storytelling follows directly from that structure.

The deliverables include content architecture, a defined user journey, improved user experience, brand storytelling, product storytelling, and a content audit that shows what is working and what is not. Good content can influence a buying decision more than design alone, so this work is treated as a core part of the website, not an afterthought.

We have applied this strategy for brands like Bitana and Vorelpay, helping their websites communicate with clarity. Content strategy works hand-in-hand with Insights & Analytics, Motion Graphics, and Research & Discovery, so the message and the medium support each other. If you suspect your website is not saying the right things, our team will help you find what it should be saying.`,
    deliverables: [
      'Content Architecture',
      'User Journey',
      'User Experience',
      'Brand Storytelling',
      'Product Storytelling',
      'Content Audit',
    ],
    related: [
      { name: 'Insights & Analytics', href: '/insights-analytics' },
      { name: 'Motion Graphics', href: '/motion-graphics' },
      { name: 'Research & Discovery', href: '/research-discovery' },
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
        id: "vorelpay",
        title: "Vorelpay",
        subtitle: "Corporate Website",
        imageName: "portfolio-vorelpay",
        imageAlt: "Vorelpay Corporate Website Showcase",
      },
    ]
  }
};
