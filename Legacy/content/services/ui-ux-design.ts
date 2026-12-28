import { ServiceConfig } from "./types";

export const uiUxDesignConfig: ServiceConfig = {
  hero: {
    headline: "UI/UX Design",
    imageName: "service-ui-ux-design",
    subheadline: "We design intuitive digital products people enjoy using.",
    description: "Our user-focused process makes every interaction clear, useful, intuitive, and aligned with your business goals."
  },
  content: {
    mainContent: `UI/UX design is the discipline of making digital products feel obvious to use — interfaces that look refined, behave predictably, and move people toward the outcome your business needs. It is for product teams, startups, and companies whose software or website frustrates users with confusing flows, unclear navigation, or experiences that feel out of step with modern expectations. The problem it solves is drop-off: when people give up on a product because it is hard to understand, the interface is almost always the reason.

We begin with the user, not the screen. Our process starts with research into how your audience behaves and what they are trying to accomplish, then maps the full user journey to find friction points. We design smoother interactions around those findings, working through wireframes and interactive prototypes before committing to high-fidelity visual design. Clarity, accessibility, and consistency are treated as requirements rather than polish.

The deliverables you receive are the complete interface system: user research, user journey mapping, wireframing, interactive prototypes, the final visual interface design, and a design system that keeps the product consistent as it grows. We design specifically for the devices and contexts your users actually arrive from, so the experience works in real use rather than in demos.

We have applied this process to products across fintech and corporate platforms, including Bitana and Vorelpay, where better UX decisions translated directly into more usable, trustworthy experiences. UI/UX design pairs naturally with Website Design, Responsive Web Design, and Research & Discovery when a project needs both direction and craft. Tell us where your users are getting stuck and we will show you how the interface can fix it.`,
    deliverables: [
      'User Research',
      'Wireframing',
      'Interactive Prototyping',
      'Visual Interface Design',
      'User Journey Mapping',
      'Design Systems',
    ],
    related: [
      { name: 'Website Design', href: '/website-design' },
      { name: 'Responsive Web Design', href: '/responsive-web-design' },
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
