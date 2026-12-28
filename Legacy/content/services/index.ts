import { ServiceConfig } from "./types";
import { websiteDesignConfig } from "./website-design";
import { uiUxDesignConfig } from "./ui-ux-design";
import { responsiveWebDesignConfig } from "./responsive-web-design";
import { websiteDevelopmentConfig } from "./website-development";
import { corporateIdentityConfig } from "./corporate-identity";
import { insightsAnalyticsConfig } from "./insights-analytics";
import { motionGraphicsConfig } from "./motion-graphics";
import { researchDiscoveryConfig } from "./research-discovery";
import { seoServicesConfig } from "./seo-services";
import { contentStrategyConfig } from "./content-strategy";

export const SERVICES_CONFIG: Record<string, ServiceConfig> = {
  "website-design": websiteDesignConfig,
  "ui-ux-design": uiUxDesignConfig,
  "responsive-web-design": responsiveWebDesignConfig,
  "website-development": websiteDevelopmentConfig,
  "corporate-identity": corporateIdentityConfig,
  "insights-analytics": insightsAnalyticsConfig,
  "motion-graphics": motionGraphicsConfig,
  "research-discovery": researchDiscoveryConfig,
  "seo-services": seoServicesConfig,
  "content-strategy": contentStrategyConfig,
};

export type { ServiceConfig, ServiceHeroConfig, ServiceMainContentConfig, ServiceRecentWorkConfig, RelatedService } from "./types";
