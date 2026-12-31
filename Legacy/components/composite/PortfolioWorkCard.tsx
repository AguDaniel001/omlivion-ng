"use client";

import { useRef } from "react";
import DaButton from "@/components/ui/buttons/DaButton";
import DaText from "@/components/ui/typography/DaText";
import { DaImage } from "@/components/ui/image/DaImage";
import type { DaImageName } from "@/components/ui/image/daImage.registry";
import { useWorkCardAnimation } from "@/hooks/useWorkCardAnimation";

interface PortfolioWorkCardProps {
  project: {
    id: string;
    title: string;
    subtitle: string;
    imageName: DaImageName;
    imageAlt: string;
    liveUrl: string;
  };
  index: number;
}

export default function PortfolioWorkCard({
  project,
  index,
}: PortfolioWorkCardProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const skewRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);

  useWorkCardAnimation(
    {
      parallax: parallaxRef,
      container: containerRef,
      skew: skewRef,
      image: imageRef,
      title: titleRef,
      subtitle: actionRef,
    },
    { index, parallax: false },
  );

  return (
    <div ref={containerRef} className="w-full min-w-0">
      <div className="group relative aspect-video overflow-hidden">
        <div ref={skewRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none will-change-transform [transform-style:preserve-3d]">
          <div ref={imageRef} className="relative h-full w-full p-[1px] will-change-transform [transform-style:preserve-3d]">
            <DaImage
              name={project.imageName}
              alt={project.imageAlt}
              fill
              priority={index === 0}
              variant="card"
              className="object-cover scale-[1.01]"
            />
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:mt-5">
        <div ref={titleRef} className="min-w-0">
          <DaText variant="titleLg" tag="h3" align="left">
            {project.title}
          </DaText>
          <DaText variant="bodySm" align="left" className="opacity-90">
            {project.subtitle}
          </DaText>
        </div>
        <div ref={actionRef} className="flex shrink-0 flex-row flex-wrap items-center justify-end gap-3 md:gap-5">
          {project.liveUrl ? (
            <DaButton
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="underline"
              className="shrink-0 text-sm md:text-base"
            >
              Visit site
            </DaButton>
          ) : null}
          <DaButton
            href={`/work/${project.id}`}
            variant="underline"
            className="shrink-0 text-sm md:text-base"
          >
            Case study
          </DaButton>
        </div>
      </div>
    </div>
  );
}
