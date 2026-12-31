import { ServiceConfig } from "./types";

export const websiteDesignConfig: ServiceConfig = {
  hero: {
    headline: "Website Design",
    imageName: "service-website-design",
    subheadline: "We design high-end marketing websites for ambitious brands.",
    description: "Our designers translate your brand vision into a distinctive visual language built for the web."
  },
  content: {
    mainContent: `Website design is the practice of shaping how a business presents itself online - the look, structure, and experience that turn first impressions into trust. It is built for ambitious brands, growing companies, and B2B businesses that are competing for serious buyers online and can no longer afford a website that looks generic or fails to communicate what makes them different. If your current site is not attracting the right traffic, not converting the visitors it does attract, or not reflecting the quality of what you actually offer, website design is where that problem gets solved.

Our approach is strategy-led and design-driven. We begin by understanding your brand vision and your business goals, then shape that into a clear site architecture and user flow before a single visual direction is chosen. From there we explore design directions, refine the interface, and build a cohesive design system so every page of the site feels intentional rather than assembled.

The deliverables we produce are the complete design foundation for your website: moodboards that capture the intended look and feel, site architecture, wireframes that define structure and hierarchy, visual concepts, and the final user interface and user experience. Because we design responsively from the start, that system adapts naturally across desktop, tablet, and mobile rather than being bolted on at the end.

This is the kind of work we have done for brands like Luminess and Bitana - the same process and the same standards applied to their websites. Website design usually travels with UI/UX Design, Website Development, and Responsive Web Design depending on where your project begins. If you are ready to see what your brand could look like done properly, reach out to our team and we will map out the first step with you.`,
    
    deliverables: [
      'Moodboards',
      'Site Architecture',
      'Wireframes',
      'Visual Concepts',
      'User Interface',
      'User Experience',
    ],
    related: [
      { name: 'UI/UX Design', href: '/ui-ux-design' },
      { name: 'Responsive Web Design', href: '/responsive-web-design' },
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
        id: "bitana",
        title: "Bitana",
        subtitle: "Corporate Website",
        imageName: "portfolio-bitana",
        imageAlt: "Bitana Corporate Website Showcase",
      },
    ]
  }
};
