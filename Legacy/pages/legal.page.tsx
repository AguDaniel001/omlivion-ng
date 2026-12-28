import { GetStaticProps } from 'next';
import { allLegals, type Legal } from 'contentlayer/generated';
import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";
import { toLegalConfig } from "@/components/sections/main/legal/legal.config";

const PageHeroSection = dynamic(() => import("@/components/sections/main/page-hero-section/PageHeroSection"), { ssr: true });
const LegalDocumentSection = dynamic(() => import("@/components/sections/main/legal/LegalDocumentSection"), { ssr: true });

export default function LegalPage({ legals }: { legals: Legal[] }) {
  const config = toLegalConfig(legals);

  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata pageKey="legal" />
      <PageHeroSection
        overline="Legal"
        headline="Clear, plain-language policies."
        description="Company information, terms, privacy, cookies, and intellectual property."
      />
      <LegalDocumentSection config={config} />
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      legals: allLegals,
    },
  };
};
