import { GetStaticPaths, GetStaticProps } from 'next';
import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";
import { Section } from '@/components/layout';
import { WORK_CONFIG, WorkConfig } from "@/content/work";
import { WORK_PROJECTS } from "@/components/sections/main/work/WorkGrid";

const CtaSection = dynamic(() => import("@/components/composite/Cta"));
const RecentWorkSection = dynamic(() => import("@/components/sections/main/service-page/RecentWorkSection"));
const WorkHeroSection = dynamic(() => import("@/components/sections/main/work-page/WorkHeroSection"), { ssr: true });
const WorkWideImage = dynamic(() => import("@/components/sections/main/work-page/WorkWideImage"), { ssr: true });
const WorkVideoSection = dynamic(() => import("@/components/sections/main/work-page/WorkVideoSection"), { ssr: true });
const WorkTextBlock = dynamic(() => import("@/components/sections/main/work-page/WorkTextBlock"), { ssr: true });
const WorkDesignSection = dynamic(() => import("@/components/sections/main/work-page/WorkDesignSection"), { ssr: true });
const WorkDesktopGrid = dynamic(() => import("@/components/sections/main/work-page/WorkDesktopGrid"), { ssr: true });
const WorkMobileGrid = dynamic(() => import("@/components/sections/main/work-page/WorkMobileGrid"), { ssr: true });

export default function WorkDetailPage({ workData, slug }: { workData: WorkConfig; slug: string }) {
  const allIds = WORK_PROJECTS.map((p) => p.id);
  const currentIndex = allIds.indexOf(slug);
  const remaining = WORK_PROJECTS.filter((p) => p.id !== slug);
  const excludeIdx = currentIndex % remaining.length;
  const relatedProjects = remaining.filter((_, i) => i !== excludeIdx);

  if (!workData) {
    return <div className="min-h-screen flex items-center justify-center">Project not found</div>;
  }

  const metaTitle = `${workData.hero.headline} Website Design Case Study | Omlivion`;

  const designSections = [
    {
      title: workData.content.textBlocks[2].title,
      description: workData.content.textBlocks[2].description,
      imageName: workData.content.decorativeImages[0],
    },
    {
      title: workData.content.textBlocks[3].title,
      description: workData.content.textBlocks[3].description,
      imageName: workData.content.decorativeImages[1],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata 
        title={metaTitle}
        description={workData.hero.description}
        canonical={`/work/${slug}`}
        type="article"
        useTemplate={false}
      />
      <WorkHeroSection key={slug}
        headline={workData.hero.headline}
        imageName={workData.hero.imageName}
        subheadline={workData.hero.subheadline}
        description={workData.hero.description}
        overline="Case Study"
        services={workData.hero.services}
        roles={workData.hero.roles}
      />
      <WorkWideImage imageName={workData.content.wideImages[0]} alt={workData.hero.headline} />
      <WorkVideoSection videoSrc={workData.content.videos[0]} />
      <Section padding="none" container="default">
        <WorkTextBlock title={workData.content.textBlocks[0].title} description={workData.content.textBlocks[0].description} />
      </Section>
      <WorkVideoSection videoSrc={workData.content.videos[1]} />
      <WorkDesktopGrid
        title={workData.content.textBlocks[1].title}
        description={workData.content.textBlocks[1].description}
        leftImage={workData.content.twoColumnImages[0]}
        rightImage={workData.content.twoColumnImages[1]}
      />
      
      <WorkWideImage imageName={workData.content.wideImages[1]} alt={workData.hero.headline} />
      {designSections.map((section, index) => (
        <WorkDesignSection
          key={index}
          title={section.title}
          description={section.description}
          imageName={section.imageName}
          textSectionClassName={index === 0 ? 'pt-40' : ''}
        />
      ))}

      <WorkMobileGrid
        title={workData.content.textBlocks[4].title}
        description={workData.content.textBlocks[4].description}
        leftImage={workData.content.mobileGridImages[0]}
        rightImages={[workData.content.mobileGridImages[1], workData.content.mobileGridImages[2]]}
      />
      <RecentWorkSection title="More Work" projects={relatedProjects} />
      <CtaSection />
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(WORK_CONFIG).map((slug) => ({
    params: { slug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  const workData = WORK_CONFIG[slug];

  if (!workData) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      workData,
      slug,
    },
  };
};
