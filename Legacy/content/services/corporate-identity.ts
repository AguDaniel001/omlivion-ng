import { ServiceConfig } from "./types";

export const corporateIdentityConfig: ServiceConfig = {
  hero: {
    headline: "Corporate Identity",
    imageName: "service-corporate-identity",
    subheadline: "We create distinctive visual identities built to grow with your business.",
    description: "We create brand systems that set you apart and build trust with customers and stakeholders."
  },
  content: {
    mainContent: `Corporate identity is the visual expression of your brand - the logo, identity system, guidelines, and collateral that shape how customers, partners, investors, and the public experience your company. It is for businesses that look interchangeable with their competitors, that have outgrown a logo designed years ago, or that are serious about being recognised and remembered. The problem it solves is invisibility: a weak or inconsistent identity makes a strong company look forgettable and hard to trust.

We start with a kickoff and research phase to understand your business, your audience, and the market you operate in. We work as an extension of your team, developing a visual direction that aligns with your messaging and wider company vision. From relevant references and fresh ideas, we build a modern, distinctive, and ownable identity - one that can grow with the business rather than date quickly.

The deliverables are the complete identity system: logo and identity design, clear brand guidelines that keep every future asset consistent, the business system, and supporting collateral across print and packaging. Every element is designed to build the same coherent impression wherever your brand appears.

We have built this kind of identity work for companies like Luminess and Bitana, creating systems designed to set them apart and earn trust with their audiences. Corporate identity typically pairs with Website Design, Motion Graphics, and Research & Discovery, so the identity is carried through everything your customers touch. If you are ready to give your company an identity it can actually grow into, start a conversation with us.`,
    deliverables: [
      'Logo & Identity',
      'Brand Guidelines',
      'Business System',
      'Collateral',
      'Print & Packaging',
      'Visual Identity',
    ],
    related: [
      { name: 'Website Design', href: '/website-design' },
      { name: 'Motion Graphics', href: '/motion-graphics' },
      { name: 'Research & Discovery', href: '/research-discovery' },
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
