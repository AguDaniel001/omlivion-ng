import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const PageHeroSection = dynamic(() => import("@/components/sections/main/page-hero-section/PageHeroSection"), { ssr: true });
const WorkGrid = dynamic(() => import("@/components/sections/main/work/WorkGrid"));

export default function WorkPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata pageKey="work" />
      <PageHeroSection 
        overline="Selected Work"
        headline="Some of our best work."
        description="Solving different business challenges through thoughtful design and useful UX."
      />
      <WorkGrid className="mb-30" />

    </div>
  );
}
