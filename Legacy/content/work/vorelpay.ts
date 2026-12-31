import { WorkConfig } from "./types";

export const vorelpayConfig: WorkConfig = {
  hero: {
    headline: "Vorelpay",
    imageName: "portfolio-vorelpay-desktop",
    subheadline: "Redefining trust in digital payments",
    description: "A cutting-edge corporate platform built for Vorelpay, a fintech company redefining digital payment solutions.",
    services: ["Website Design", "UI/UX", "Development", "Brand Identity", "Security & Compliance"],
    roles: ["Build Trust & Credibility", "Simplify Complex Fintech Concepts", "Drive Enterprise Adoption"],
  },
  content: {
    mainContent: `Vorelpay came to us with a vision to transform the way businesses handle digital transactions. Our challenge was to create a website that communicates trust, security, and innovation - the three pillars of the fintech industry - while maintaining a sleek, modern aesthetic.
    
We began with an extensive research phase, analyzing competitor platforms and identifying key opportunities to differentiate Vorelpay in a crowded market. Our design team developed a visual language that balances corporate professionalism with the dynamic energy of a tech startup.

The final deliverable is a high-performance website that instills confidence in potential clients, clearly communicates complex payment solutions, and provides an exceptional user experience across every touchpoint.`,
    deliverables: [
      'Market Research & Analysis',
      'Brand Positioning',
      'UX Strategy & Wireframing',
      'Visual Design',
      'Custom Development',
      'Security & Compliance',
    ],
    related: [
      { name: 'Luminess', href: '/work/luminess' },
      { name: 'Bitana', href: '/work/bitana' },
      { name: 'Wave Trade Academy', href: '/work/wavetradeacademy' },
    ],
    textBlocks: [
      {
        title: "Shaping Vorelpay's sleek, secure, and refined design aesthetic",
        description: "Our design for Vorelpay combines a professional, cutting-edge aesthetic with minimalist principles, reflecting the fintech industry's clarity while avoiding sterility. The result is a sleek, trusted site that aligns with Vorelpay's innovative and security-driven culture.",
      },
      {
        title: "Defining trust and a professional fintech design ethos",
        description: "Purposeful use of colors, text, and imagery articulates Vorelpay's payment solutions and features, while custom graphics and renderings spotlight the platform's advanced technology, emphasizing the brand's commitment to security and innovation.",
      },
      {
        title: "Crafting Vorelpay's identity through professional and trustworthy hues",
        description: "Inspired by Vorelpay's current branding, we created a clean, professional color palette. With the use of bold accent colors, we're able to direct the audience's attention to CTAs and key areas of user benefit.",
      },
      {
        title: "Using typography to reflect Vorelpay's clear vision",
        description: "Using the Inter font, we echoed Vorelpay's ethos of modern and professional vibes with readability. Our selection bolsters the brand's pioneering spirit while prioritizing clarity and accessibility.",
      },
      {
        title: "Extending brand reach through a seamless, on-the-go experience",
        description: "Our mobile strategy was to replicate the desktop's impact with content and animations tailored for a top-quality user experience. Custom animations for mobile ensured the site's functionality and aesthetic appeal were seamlessly translated across devices.",
      },
    ],
    wideImages: ['portfolio-vorelpay-wide-1', 'portfolio-vorelpay-wide-2'],
    videos: [
      '/assets/images/work/vorelpay/vorelpay-video-1.mp4',
      '/assets/images/work/vorelpay/vorelpay-video-2.mp4',
    ],
    twoColumnImages: ['portfolio-vorelpay-desktop-2', 'portfolio-vorelpay-desktop-1'],
    mobileGridImages: ['portfolio-vorelpay-mobile-2', 'portfolio-vorelpay-mobile-1', 'portfolio-vorelpay-mobile-3'],
    decorativeImages: ['portfolio-vorelpay-pallete', 'portfolio-vorelpay-font'],
  },
  seoTags: ['B2B', 'Web Design', 'Fintech Company']
};
