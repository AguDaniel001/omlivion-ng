import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout";
import CtaSection from "@/components/composite/Cta";
import RecentWorkSection from "@/components/sections/main/service-page/RecentWorkSection";
import WorkDesignSection from "@/components/sections/main/work-page/WorkDesignSection";
import WorkDesktopGrid from "@/components/sections/main/work-page/WorkDesktopGrid";
import WorkHeroSection from "@/components/sections/main/work-page/WorkHeroSection";
import WorkMobileGrid from "@/components/sections/main/work-page/WorkMobileGrid";
import WorkTextBlock from "@/components/sections/main/work-page/WorkTextBlock";
import WorkVideoSection from "@/components/sections/main/work-page/WorkVideoSection";
import WorkWideImage from "@/components/sections/main/work-page/WorkWideImage";
import { WORK_PROJECTS } from "@/components/sections/main/work/WorkGrid";
import { WORK_CONFIG } from "@/content/work";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(WORK_CONFIG).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const workData = WORK_CONFIG[slug];

  if (!workData) {
    return { title: "Project not found" };
  }

  return {
    title: `${workData.hero.headline} Website Design Case Study`,
    description: workData.hero.description,
    alternates: {
      canonical: `/work/${slug}`,
    },
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const workData = WORK_CONFIG[slug];

  if (!workData) {
    notFound();
  }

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
  const relatedProjects = WORK_PROJECTS.filter(
    (project) => project.id !== slug,
  ).slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col">
      <WorkHeroSection
        headline={workData.hero.headline}
        imageName={workData.hero.imageName}
        subheadline={workData.hero.subheadline}
        description={workData.hero.description}
        overline="Case Study"
        services={workData.hero.services}
        roles={workData.hero.roles}
      />
      <WorkWideImage
        imageName={workData.content.wideImages[0]}
        alt={workData.hero.headline}
      />
      <WorkVideoSection videoSrc={workData.content.videos?.[0]} />
      <Section padding="none" container="default" data-theme="light">
        <WorkTextBlock
          title={workData.content.textBlocks[0].title}
          description={workData.content.textBlocks[0].description}
        />
      </Section>
      <WorkVideoSection videoSrc={workData.content.videos?.[1]} />
      <WorkDesktopGrid
        title={workData.content.textBlocks[1].title}
        description={workData.content.textBlocks[1].description}
        leftImage={workData.content.twoColumnImages[0]}
        rightImage={workData.content.twoColumnImages[1]}
      />
      <WorkWideImage
        imageName={workData.content.wideImages[1]}
        alt={workData.hero.headline}
      />
      {designSections.map((section, index) => (
        <WorkDesignSection
          key={section.imageName}
          title={section.title}
          description={section.description}
          imageName={section.imageName}
          textSectionClassName={index === 0 ? "pt-40" : ""}
        />
      ))}
      <WorkMobileGrid
        title={workData.content.textBlocks[4].title}
        description={workData.content.textBlocks[4].description}
        leftImage={workData.content.mobileGridImages[0]}
        rightImages={[
          workData.content.mobileGridImages[1],
          workData.content.mobileGridImages[2],
        ]}
      />
      <RecentWorkSection title="More work" projects={relatedProjects} />
      <CtaSection
        buttonHref="/#contact"
        buttonText="Start a project"
        bgFill="brand"
      />
    </div>
  );
}
