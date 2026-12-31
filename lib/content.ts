import type { DaImageName } from "@/components/ui/image/daImage.registry";

/**
 * Central content source for the Omlivion local landing page.
 * Keeping copy and data here makes it easy to edit without touching layout code.
 */

export const site = {
  name: "Omlivion",
  url: "https://ng.omlivion.com",
  tagline: "Making businesses impossible to overlook.",
  description:
    "Omlivion is a Nigerian digital agency in Enugu delivering web design and development, business branding, Google visibility and AI search optimisation for businesses across Nigeria.",
  email: "hello@omlivion.com",
  phone: {
    display: "+234 913 387 1179",
    href: "tel:+2349133871179",
  },
  whatsapp: {
    display: "+234 913 387 1179",
    number: "2349133871179",
  },
  address: {
    line1: "77 Chime Avenue, Mr Biggs Busstop",
    line2: "New Haven, Enugu",
    country: "Nigeria",
    full: "77 Chime Avenue, Mr Biggs Busstop, New Haven, Enugu, Nigeria",
    mapsUrl:
      "https://maps.google.com/?q=77+Chime+Avenue,+Mr+Biggs+Busstop,+New+Haven,+Enugu",
  },
  cities: [
    "Enugu",
    "Lagos",
    "Abuja",
    "Port Harcourt",
    "Ibadan",
    "Kano",
    "Aba",
    "Onitsha",
    "Uyo",
    "Benin City",
  ],
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Omlivion! I'd like to talk about a project for my business.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string, body?: string) {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${site.email}?${params.toString()}`;
}

/* ─── Navigation ──────────────────────────────────────────────────────────── */

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "Testimonials", href: "/#testimonials" },
];

export const mobileNavItems: NavItem[] = [
  ...navItems,
  { label: "Contact", href: "/#contact" },
];

/* ─── Socials ─────────────────────────────────────────────────────────────── */

export type SocialIcon = "x" | "instagram" | "linkedin" | "facebook";

export interface SocialLink {
  name: string;
  href: string;
  icon: SocialIcon;
}

export const socials: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/omlivionofficial/",
    icon: "instagram",
  },
  { name: "X", href: "https://x.com/omlivion", icon: "x" },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/omlivion",
    icon: "linkedin",
  },
  {
    name: "Facebook",
    href: "https://web.facebook.com/profile.php?id=61592261738525",
    icon: "facebook",
  },
];

/* ─── Client brands ───────────────────────────────────────────────────────── */

export interface Brand {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** Rendered logo height in the marquee (px). */
  logoHeight: number;
}

export const brands: Brand[] = [
  {
    name: "Wave Trade Academy",
    logo: "/assets/images/brands/Omlivion_Client_WaveTrade-Academy-logo.png",
    width: 582,
    height: 162,
    logoHeight: 32,
  },
  {
    name: "VorelPay",
    logo: "/assets/images/brands/Omlivion_Client_Vorelpay-logo.png",
    width: 438,
    height: 116,
    logoHeight: 31,
  },
  {
    name: "Bitana",
    logo: "/assets/images/brands/Omlivion_Client_Bitana-logo.png",
    width: 456,
    height: 135,
    logoHeight: 31,
  },
  {
    name: "Luminess",
    logo: "/assets/images/brands/Omlivion_Client_Luminess-logo.png",
    width: 712,
    height: 128,
    logoHeight: 28,
  },
  {
    name: "AIVC Global",
    logo: "/assets/images/brands/Omlivion_Client_AIVC-Global-logo.png",
    width: 524,
    height: 137,
    logoHeight: 31,
  },
  {
    name: "Richsmile Surprises",
    logo: "/assets/images/brands/Omlivion_Client_Richsmile-Surprises-logo.png",
    width: 416,
    height: 221,
    logoHeight: 48,
  },
  {
    name: "Swita",
    logo: "/assets/images/brands/Omlivion_Client_Swita-logo.png",
    width: 453,
    height: 93,
    logoHeight: 27,
  },
  {
    name: "Plotpilot",
    logo: "/assets/images/brands/Omlivion_Client_Plotpilot-logo.png",
    width: 614,
    height: 571,
    logoHeight: 46,
  },
];

/* ─── Selected work ───────────────────────────────────────────────────────── */

export interface Project {
  id: string;
  name: string;
  category: string;
  summary: string;
  services: string[];
  image: string;
  imageAlt: string;
  /** Soft background glow behind the project preview. */
  tint: string;
}

export const projects: Project[] = [
  {
    id: "wavetrade-academy",
    name: "Wave Trade Academy",
    category: "Education · Trading academy",
    summary:
      "A credible, conversion-focused learning platform that turns a complex trading curriculum into a clear first step for aspiring traders.",
    services: [
      "Digital Strategy",
      "Brand Identity",
      "UI/UX Design",
      "Web Development",
    ],
    image:
      "/assets/images/work/wavetradeacademy/wavetradeacademy-desktop.webp",
    imageAlt:
      "Wave Trade Academy website homepage on desktop, designed by Omlivion",
    tint: "#B8CCFF",
  },
  {
    id: "vorelpay",
    name: "VorelPay",
    category: "Fintech · Digital payments",
    summary:
      "A fast, trustworthy product website that makes a busy payments platform feel simple - and guides visitors towards becoming agents and app users.",
    services: [
      "Website Design",
      "UI/UX Design",
      "Web Development",
      "Brand Identity",
    ],
    image: "/assets/images/work/vorelpay/vorelpay-desktop.webp",
    imageAlt: "VorelPay website homepage on desktop, designed by Omlivion",
    tint: "#A9E0C4",
  },
  {
    id: "bitana",
    name: "Bitana",
    category: "Crypto · Fintech",
    summary:
      "A bold, approachable digital presence that turns complex crypto and bill-payment tools into a story everyday users can follow.",
    services: [
      "Brand Strategy",
      "UI/UX Design",
      "Web Development",
      "Content Creation",
    ],
    image: "/assets/images/work/bitana/bitana-desktop.webp",
    imageAlt: "Bitana website homepage on desktop, designed by Omlivion",
    tint: "#B7B4FF",
  },
  {
    id: "luminess",
    name: "Luminess",
    category: "Beauty · Lifestyle",
    summary:
      "A refined brand and online experience that brings a premium beauty company's elegance, clarity and ease to every screen.",
    services: [
      "Brand Discovery",
      "UI/UX Design",
      "Responsive Design",
      "Content Strategy",
    ],
    image: "/assets/images/work/luminess/luminess-desktop.webp",
    imageAlt: "Luminess website homepage on desktop, designed by Omlivion",
    tint: "#E8D9C4",
  },
];

/* ─── Services ────────────────────────────────────────────────────────────── */

export type ServiceIconName =
  | "web"
  | "brand"
  | "landing"
  | "store"
  | "seo"
  | "content";

export type ServiceAccent =
  | "purple"
  | "lime"
  | "peach"
  | "sky"
  | "sand"
  | "rose";

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: ServiceIconName;
  accent: ServiceAccent;
  imageName: DaImageName;
}

export const services: Service[] = [
  {
    id: "websites",
    number: "01",
    title: "Website Design & Development",
    description:
      "Fast, mobile-first business websites that look premium, load quickly and turn visitors into enquiries, bookings and sales.",
    tags: ["Business websites", "CMS", "Analytics"],
    icon: "web",
    accent: "purple",
    imageName: "service-website-design",
  },
  {
    id: "seo-google-visibility",
    number: "02",
    title: "SEO & Google Visibility",
    description:
      "Help customers find you on Google Search and Maps with technical SEO, local optimisation and clear content that ranks for the services you offer.",
    tags: ["Local SEO", "Google Business Profile", "Technical SEO"],
    icon: "seo",
    accent: "sand",
    imageName: "service-seo-services",
  },
  {
    id: "ai-recommendation-optimization",
    number: "03",
    title: "AI Optimisation for Recommendations",
    description:
      "Make your expertise easier for AI search and recommendation tools to understand and surface with useful content and clear, structured information.",
    tags: ["AI search", "Structured content", "Recommendations"],
    icon: "content",
    accent: "peach",
    imageName: "service-content-strategy",
  },
  {
    id: "business-branding",
    number: "04",
    title: "Business Branding",
    description:
      "Build a distinctive identity with a logo, colours, typography and clear guidelines that keep every customer touchpoint consistent.",
    tags: ["Logo & identity", "Brand guidelines", "Positioning"],
    icon: "brand",
    accent: "lime",
    imageName: "service-corporate-identity",
  },
];

/* ─── Why Omlivion ────────────────────────────────────────────────────────── */

export interface Reason {
  number: string;
  title: string;
  description: string;
}

export const reasons: Reason[] = [
  {
    number: "01",
    title: "Mobile-first by default",
    description:
      "Most of your customers will meet you on a phone. We design for the small screen first, so your site feels fast and effortless on real Nigerian networks.",
  },
  {
    number: "02",
    title: "Local insight. Global craft.",
    description:
      "We understand the pace, trust signals and buying habits of the Nigerian market - and match them with design standards that compete anywhere.",
  },
  {
    number: "03",
    title: "Designed to convert",
    description:
      "A website should do more than look good. Clear messaging, smart journeys and WhatsApp-ready contact points turn visitors into real enquiries.",
  },
  {
    number: "04",
    title: "A team you can reach",
    description:
      "Based in Enugu, working across Nigeria. No layers of account managers - you speak directly with the people designing and building your project.",
  },
];

/* ─── Process ─────────────────────────────────────────────────────────────── */

export interface Step {
  number: string;
  title: string;
  description: string;
}

export const processSteps: Step[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start with a relaxed conversation about your business, customers and goals - then look at what is working and where the opportunities are.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We turn what we learn into a clear plan: the right pages, messages and features your business needs to convert.",
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "We design, write and develop your project in stages. You see real progress and give feedback along the way - no surprises at the end.",
  },
  {
    number: "04",
    title: "Launch & Grow",
    description:
      "We launch, connect your domain and tracking, and support you afterwards. As your business grows, we help you keep improving.",
  },
];

export const processPromises: string[] = [
  "Clear scope & quote upfront",
  "Progress updates at every stage",
  "Support after launch",
];

/* ─── Testimonials ────────────────────────────────────────────────────────── */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: "purple" | "lime" | "peach";
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Omlivion took us from a blank canvas to a complete educational platform. They shaped our brand identity, designed a site that genuinely teaches and converts, and made enrollment effortless for our students. The result speaks for itself.",
    name: "Daniel Chukwuebuka",
    role: "CEO, Wave Trade Academy",
    initials: "DC",
    accent: "purple",
  },
  {
    quote:
      "An unbelievable team with incredible talent. I would recommend Omlivion to anyone looking for a highly creative digital agency.",
    name: "Lynda Chinwe",
    role: "CEO, Rich-Smile Surprises",
    initials: "LC",
    accent: "lime",
  },
  {
    quote:
      "Great team, easy to work with, timely support, exceptional results.",
    name: "Henry Ikenna",
    role: "CEO, AIVC Global",
    initials: "HI",
    accent: "peach",
  },
];

/* ─── FAQ ─────────────────────────────────────────────────────────────────── */

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Every business is different, so we give you a clear, itemised quote in Naira after a short discovery chat. Tell us your goals and budget, and we will recommend the right scope for you - no hidden charges.",
  },
  {
    question: "How long will my project take?",
    answer:
      "It depends on the scope. A focused landing page can go live in a few weeks, while larger business websites and online stores take a little longer. Before we start, you will get a clear timeline with milestones.",
  },
  {
    question: "Do you only work with businesses in Enugu?",
    answer:
      "Not at all. We are proudly based in Enugu and work with businesses across Nigeria - including Lagos, Abuja, Port Harcourt and beyond. Most of our process runs smoothly online and over WhatsApp.",
  },
  {
    question: "Can you handle my domain, hosting and email?",
    answer:
      "Yes. We can help you choose and set up your domain, reliable hosting, business email and analytics - all registered in your name so you stay in control.",
  },
  {
    question: "I already have a website. Can you improve it?",
    answer:
      "Absolutely. We will start by reviewing what you have, identify what is holding it back, and advise honestly whether a redesign, rebuild or targeted improvements will give you the best return.",
  },
  {
    question: "Do you support the website after launch?",
    answer:
      "Yes. Every project includes post-launch support, and we offer ongoing care and improvement plans to keep your site secure, fast and growing with your business.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send us a message on WhatsApp or fill in the form below. Tell us a little about your business and what you need, and we will get back to you to arrange a short, no-pressure chat.",
  },
];

/* ─── Contact form options ────────────────────────────────────────────────── */

export const serviceOptions: string[] = [
  "Website design & development",
  "Brand identity & strategy",
  "Landing page or campaign",
  "Online store",
  "Local SEO & Google visibility",
  "Content & motion",
  "Something else / not sure yet",
];

export const timelineOptions: string[] = [
  "As soon as possible",
  "In 1–2 months",
  "In 3+ months",
  "Just exploring",
];
