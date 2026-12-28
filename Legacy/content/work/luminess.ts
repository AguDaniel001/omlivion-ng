import { WorkConfig } from "./types";

export const luminessConfig: WorkConfig = {
  hero: {
    headline: "Luminess",
    imageName: "portfolio-luminess-desktop",
    subheadline: "Bringing elegance to digital beauty experiences",
    description: "A sophisticated corporate website designed for Luminess, a premium beauty and lifestyle brand seeking to elevate its digital presence.",
    services: ["Brand Discovery", "UI/UX Design", "Responsive Web Design", "Content Strategy", "Performance Optimization"],
    roles: ["Elevate Brand Experience", "Engage Beauty Audience", "Showcase Premium Products"],
  },
  content: {
    mainContent: `We partnered with Luminess to craft a digital experience that mirrors the elegance and quality of their brand. The project required a delicate balance between visual sophistication and functional clarity, ensuring that every visitor is immersed in the brand's world from the moment they land on the page.
    
Our team conducted an in-depth brand immersion to understand Luminess's core values, target audience, and competitive landscape. This research informed every design decision, from the refined color palette and typography to the intuitive navigation structure that guides users seamlessly through the brand story.

The result is a website that not only looks stunning but also performs flawlessly across all devices, driving engagement and reinforcing Luminess's position as a leader in the beauty industry.`,
    deliverables: [
      'Brand Discovery & Strategy',
      'UI/UX Design',
      'Responsive Web Design',
      'Front-end Development',
      'Content Strategy',
      'Performance Optimization',
    ],
    related: [
      { name: 'Vorelpay', href: '/work/vorelpay' },
      { name: 'Bitana', href: '/work/bitana' },
      { name: 'Wave Trade Academy', href: '/work/wavetradeacademy' },
    ],
    textBlocks: [
      {
        title: "Shaping Luminess' sleek, smart, and refined design aesthetic",
        description: "Our design for Luminess combines a light, elegant aesthetic with minimalist principles, reflecting the brand's premium positioning while avoiding sterility. The result is a sleek, refined site that aligns with Luminess' innovative and value-driven culture.",
      },
      {
        title: "Visualizing elegance and defining a sophisticated design ethos",
        description: "Purposeful use of colors, text, and imagery articulates Luminess' beauty solutions and features, while custom photography and renderings spotlight the brand's high-end product line, emphasizing the brand's commitment to excellence and innovation.",
      },
      {
        title: "Crafting Luminess' identity through elegant and chromatic hues",
        description: "Inspired by Luminess' current branding, we created a clean, sophisticated color palette. With the use of elegant tones, we're able to direct the audience's attention to CTAs and key areas of user benefit.",
      },
      {
        title: "Using typography to reflect Luminess' clear vision",
        description: "Using the Libertinus font, we echoed Luminess' ethos of modern and cutting-edge vibes with readability. Our selection bolsters the brand's pioneering spirit while prioritizing clarity and accessibility.",
      },
      {
        title: "Extending brand reach through a seamless, on-the-go experience",
        description: "Our mobile strategy was to replicate the desktop's impact with content and animations tailored for a top-quality user experience. Custom animations for mobile ensured the site's functionality and aesthetic appeal were seamlessly translated across devices.",
      },
    ],
    wideImages: ['portfolio-luminess-wide-1', 'portfolio-luminess-wide-2'],
    videos: [
      '/assets/images/work/luminess/luminess-video-1.mp4',
      '/assets/images/work/luminess/luminess-video-2.mp4',
    ],
    twoColumnImages: ['portfolio-luminess-desktop-2', 'portfolio-luminess-desktop-1'],
    mobileGridImages: ['portfolio-luminess-mobile-1', 'portfolio-luminess-mobile-2', 'portfolio-luminess-mobile-3'],
    decorativeImages: ['portfolio-luminess-pallete', 'portfolio-luminess-font'],
  },
  seoTags: ['B2C', 'Web Design', 'Beauty & Lifestyle Brand']
};
