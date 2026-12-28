import { ProjectItem } from "@/components/sections/main/service-page/RecentWorkSection";
import { DaImageName } from "@/components/ui/image/daImage.registry";

export interface ServiceHeroConfig {
  headline: string;
  imageName: DaImageName;
  subheadline: string;
  description: string;
}

export interface RelatedService {
  name: string;
  href: string;
}

export interface ServiceMainContentConfig {
  mainContent: string;
  deliverables: string[];
  related: RelatedService[];
}

export interface ServiceRecentWorkConfig {
  projects: ProjectItem[];
}

export interface ServiceConfig {
  hero: ServiceHeroConfig;
  content: ServiceMainContentConfig;
  recentWork: ServiceRecentWorkConfig;
}
