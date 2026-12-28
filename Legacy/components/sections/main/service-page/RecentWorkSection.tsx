"use client";

import { useRef } from "react";
import DaText from "@/components/ui/typography/DaText";
import DaSectionContainer from "../../../layout/DaSectionContainer";
import { Stack, Grid } from "@/components/layout";
import WorkCard from "@/components/composite/WorkCard";
import { useWorkSectionAnimation } from "@/hooks/useWorkSectionAnimation";


import { DaImageName } from "@/components/ui/image/daImage.registry";

// 1. Define the type structure for our portfolio items
export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  imageName: DaImageName;
  imageAlt: string;
}

interface RecentWorkSectionProps {
  projects?: ProjectItem[];
  title?: string;
  description?: string;
  backgroundImage?: string;
}

// 2. Centralized configuration data for your 4 projects
const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "luminess",
    title: "Luminess",
    subtitle: "Corporate Website",
    imageName: "portfolio-luminess",
    imageAlt: "Luminess Corporate Website Showcase",
  },
  {
    id: "vorelpay",
    title: "Vorelpay",
    subtitle: "Corporate Website",
    imageName: "portfolio-vorelpay",
    imageAlt: "Vorelpay Corporate Website Showcase",
  },
  {
    id: "bitana",
    title: "Bitana",
    subtitle: "Corporate Website",
    imageName: "portfolio-bitana",
    imageAlt: "Bitana Corporate Website Showcase",
  },
  {
    id: "wavetradeacademy",
    title: "Wave Trade",
    subtitle: "Corporate Website",
    imageName: "portfolio-wavetradeacademy",
    imageAlt: "Wave Trade Academy Corporate Website Showcase",
  },
];

export default function RecentWorkSection({
  projects = DEFAULT_PROJECTS,
  title = "Recent Work",
}: RecentWorkSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useWorkSectionAnimation({
    container: containerRef,
    header: headerRef,
    title: titleRef,
    body: bodyRef,
  });

  return (
    <section data-theme="light" ref={containerRef} className="w-full bg-bg-canvas relative overflow-hidden">

      <DaSectionContainer className="min-h-screen flex flex-col items-center w-full py-0 relative z-10 max-md:!px-0 ">
        {/* Header Section */}
        <Stack ref={headerRef} gap="sm" className="da-container  mb-space-6 max-md:px-5 max-md:mb-space-5 !md:pt-0">
          <div className="overflow-hidden">
            <div ref={titleRef}>
                <DaText variant="headlineSm">
                  {title}
                </DaText>
            </div>
          </div>
        </Stack>

        {/* 3. Grid Container mapping the projects */}
        <Grid className="grid-cols-1 md:grid-cols-2 da-container md:!max-w-[1040px] 2xl:!max-w-[1200px] mb-space-6" gap="xl">
          {projects.map((project, index) => (
            <WorkCard 
              key={project.id}
              index={index}
              title={project.title}
              subtitle={project.subtitle}
              imageName={project.imageName}
              imageAlt={project.imageAlt}
              parallax={index % 2 !== 0}
              slug={project.id}
            />
          ))}
        </Grid>
        </DaSectionContainer>
      </section>
  );
}
