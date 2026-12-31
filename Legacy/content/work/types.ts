import { DaImageName } from "@/components/ui/image/daImage.registry";

export interface WorkHeroConfig {
  headline: string;
  imageName: DaImageName;
  subheadline?: string;
  description: string;
  services?: string[];
  roles?: string[];
}

export interface RelatedProject {
  name: string;
  href: string;
}

export interface TextBlock {
  title: string;
  description: string;
}

export interface WorkContentConfig {
  mainContent: string;
  deliverables: string[];
  related: RelatedProject[];
  textBlocks: [TextBlock, TextBlock, TextBlock, TextBlock, TextBlock];
  wideImages: [DaImageName, DaImageName];
  videos?: [string, string];
  twoColumnImages: [DaImageName, DaImageName];
  mobileGridImages: [DaImageName, DaImageName, DaImageName];
  decorativeImages: [DaImageName, DaImageName];
}

export interface WorkConfig {
  hero: WorkHeroConfig;
  content: WorkContentConfig;
  seoTags?: string[];
}
