import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";
import { SERVICES_CONFIG, ServiceConfig } from "@/content/services";

const CtaSection = dynamic(() => import("@/components/composite/Cta"));
const RecentWorkSection = dynamic(() => import("@/components/sections/main/service-page/RecentWorkSection"));
const ServiceContentSection = dynamic(() => import("@/components/sections/main/service-page/ServiceContentSection"));
const ServiceHeroSection = dynamic(() => import("@/components/sections/main/service-page/ServiceHeroSection"), { ssr: true });

export default function ServicePage({ serviceData }: { serviceData: ServiceConfig }) {
  const router = useRouter();
  const slug = router.query.slug as string;

  if (router.isFallback) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!serviceData) {
    return <div className="min-h-screen flex items-center justify-center">Service not found</div>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata serviceKey={slug} />
      <ServiceHeroSection 
        headline={serviceData.hero.headline}
        imageName={serviceData.hero.imageName}
        subheadline={serviceData.hero.subheadline}
        description={serviceData.hero.description}
      />
      <ServiceContentSection 
        content={serviceData.content.mainContent}
        servicesList={serviceData.content.deliverables}
        relatedServices={serviceData.content.related}
      />
      <RecentWorkSection 
        projects={serviceData.recentWork.projects}
      />
      <CtaSection />
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(SERVICES_CONFIG).map((slug) => ({
    params: { slug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  const serviceData = SERVICES_CONFIG[slug];

  if (!serviceData) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      serviceData,
    },
  };
}
