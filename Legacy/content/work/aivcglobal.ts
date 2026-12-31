import { WorkConfig } from "./types";

export const aivcglobalConfig: WorkConfig = {
  hero: {
    headline: "AIVC Global",
    imageName: "portfolio-aivc-global-desktop",
    subheadline: "From Nigerian farms to global buyers",
    description: "A B2B export website presenting AIVC Global's agro-commodities, product specifications, quality processes, and logistics to factories and distributors sourcing from Nigeria.",
    services: ["B2B Website Design", "UX & Information Architecture", "Responsive Web Design", "Content Strategy"],
    roles: ["Clarify the Export Offer", "Build Buyer Confidence", "Drive Product Enquiries"],
  },
  content: {
    mainContent: "AIVC Global supplies agro-commodities and solid biomass fuels to international buyers. The website brings its product range, commercial applications, export standards, and sourcing and logistics information into one clear journey, with quote and specification actions close to the relevant details.",
    deliverables: ["B2B Website Design", "UX & Information Architecture", "Responsive Web Design", "Product Information Design", "Enquiry-focused Content Structure"],
    related: [
      { name: "Plot Pilot Properties", href: "/work/plot-pilot" },
      { name: "Rich-Smile Surprises", href: "/work/richsmile-surprises" },
      { name: "Luminess", href: "/work/luminess" },
    ],
    textBlocks: [
      { title: "Making the export offer clear from the first scroll", description: "The homepage introduces AIVC's farm-to-market proposition and gives buyers direct paths to request a quote or review product specifications." },
      { title: "Making product information easier to compare", description: "Six flagship product groups are presented with their commercial applications and export-quality details, helping industrial buyers quickly find relevant commodities." },
      { title: "Putting sourcing and quality assurances in context", description: "Dedicated content explains farm-gate sourcing, pre-shipment checks, packaging and trade terms, and port-to-door logistics-key considerations for cross-border supply." },
      { title: "Balancing agricultural character with B2B clarity", description: "Rich agricultural imagery and a grounded green palette support the brand story, while concise headings and repeated enquiry actions keep the commercial purpose clear." },
      { title: "Keeping product discovery usable on mobile", description: "The responsive experience carries product details, export information, and quote actions into a compact layout for buyers reviewing options on the go." },
    ],
    wideImages: ["portfolio-aivc-global-wide-1", "portfolio-aivc-global-wide-2"],
    twoColumnImages: ["portfolio-aivc-global-desktop-2", "portfolio-aivc-global-desktop-1"],
    mobileGridImages: ["portfolio-aivc-global-mobile-2", "portfolio-aivc-global-mobile-1", "portfolio-aivc-global-mobile-3"],
    decorativeImages: ["portfolio-aivc-global-pallete", "portfolio-aivc-global-font"],
  },
  seoTags: ["Agro-Commodity Exports", "B2B Website Design", "Export Logistics"],
};
