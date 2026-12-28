import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const PageHeroSection = dynamic(() => import("@/components/sections/main/page-hero-section/PageHeroSection"), { ssr: true });
const PageImageSection = dynamic(() => import("@/components/sections/main/about/PageImageSection"));
const ServiceListSection = dynamic(() => import("@/components/sections/main/service-list/ServiceListSection"));
const BrandSection = dynamic(() => import("@/components/sections/main/brands/BrandSection"));
const SplitScrollSection = dynamic(() => import("@/components/sections/main/content-step/SplitScrollSection"));
const PartnerSection = dynamic(() => import("@/components/sections/main/Partner/PartnerSection").then(m => ({ default: m.PartnerSection })));
const CtaSection = dynamic(() => import("@/components/sections/main/cta/CtaSection"));

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata pageKey="services" />
      <PageHeroSection
        overline="What we do"
        headline="Moving brands forward online."
        description="A digital-first approach to strategy, design, and creative."
      />
      <PageImageSection imageName="workers" />
      <ServiceListSection />
      <BrandSection />
      <SplitScrollSection />
      <PartnerSection />
      <CtaSection />
    </div>
  );
}
