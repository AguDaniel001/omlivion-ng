import { ServiceConfig } from "./types";

export const motionGraphicsConfig: ServiceConfig = {
  hero: {
    headline: "Motion Graphics",
    imageName: "service-motion-graphics",
    subheadline: "We bring your brand to life through dynamic visual storytelling and motion.",
    description: "Our motion design team creates engaging animation that captures attention and makes complex ideas easier to understand."
  },
  content: {
    mainContent: `Motion graphics is the craft of bringing a brand to life through movement - using animation to capture attention, explain ideas, and make a message memorable. It is for brands that are competing for attention in feeds and on websites, or that sell products or services that are genuinely easier to understand in motion than in a static image. The problem it solves is flatness: a static brand gets scrolled past, while motion stops the eye and communicates complexity quickly.

Our process stays collaborative from the first frame. We start by understanding your visual style and the core message, then develop the animation around both - never motion for its own sake. We pay close attention to timing, rhythm, and visual impact so the final piece looks strong, communicates clearly, and stays memorable long after people have watched it.

The deliverables range across the whole spectrum of motion: brand animation, product explainers, UI and UX animation, logo animation, social media content, and 3D visualization. Whatever the format, every frame is aligned to your brand so the work feels like part of your identity rather than a one-off.

We have produced this kind of motion for brands like Luminess and Vorelpay, bringing their identities to life across their digital presence. Motion graphics works naturally with Website Design, Corporate Identity, and UI/UX Design, so the animation echoes the same visual language everywhere. If you have a message that would land better in motion, tell us what you need to communicate and we will show you how to animate it.`,
    deliverables: [
      'Brand Animation',
      'Product Explainers',
      'UI/UX Animation',
      'Social Media Content',
      'Logo Animation',
      '3D Visualization',
    ],
    related: [
      { name: 'Website Design', href: '/website-design' },
      { name: 'Corporate Identity', href: '/corporate-identity' },
      { name: 'UI/UX Design', href: '/ui-ux-design' },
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
        id: "vorelpay",
        title: "Vorelpay",
        subtitle: "Corporate Website",
        imageName: "portfolio-vorelpay",
        imageAlt: "Vorelpay Corporate Website Showcase",
      },
    ]
  }
};
