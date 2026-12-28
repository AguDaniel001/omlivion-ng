"use client";

import { useRef } from "react";
import { DaImage } from "@/components/ui/image/DaImage";
import { getImageNameFromPath, DaImageName } from "@/components/ui/image/daImage.registry";
import DaText from "@/components/ui/typography/DaText";
import Link from "next/link";
import { useWorkCardAnimation } from "@/hooks/useWorkCardAnimation";

interface InsightCardProps {
  imageSrc: string;
  imageAlt: string;
  category: string;
  title: string;
  parallax?: boolean;
  index?: number;
  link?: string;
  /** Only set for above-the-fold cards. Default false (below-fold insights). */
  priority?: boolean;
}

export default function InsightCard({
  imageSrc,
  imageAlt,
  category,
  title,
  parallax = false,
  index = 0,
  link,
  priority = false,
}: InsightCardProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const skewRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  // Use the same custom hook for consistent animations
  useWorkCardAnimation(
    {
      parallax: parallaxRef,
      container: containerRef,
      skew: skewRef,
      image: imageRef,
      title: categoryRef,
      subtitle: titleRef,
    },
    { index, parallax }
  );

  const cardContent = (
    <div 
      ref={containerRef}
      className="group relative flex flex-col w-full cursor-pointer "
    >
      {/* Rectangle Image Container */}
      <div className="relative aspect-[4/3] md:aspect-[3/2] 2xl:aspect-[4/3] w-full overflow-hidden ">
        <div ref={skewRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Added p-[1px] to create an anti-aliasing buffer zone */}
          <div 
            ref={imageRef} 
            className="relative h-full w-full p-[1px] will-change-transform [transform-style:preserve-3d]"
          >
            <DaImage
              name={getImageNameFromPath(imageSrc) as DaImageName} 
              alt={imageAlt}
              fill
              /* Scale the image up by 1% to force it into sub-pixel rendering mode */
              className="object-cover scale-[1.01] [outline:1px_solid_transparent]"
              variant="card"
              priority={priority}
            />
          </div>
        </div>
      </div>

      {/* Typography Content Bellow */}
      <div className="flex flex-col gap-6 md:gap-4 2xl:gap-6 px-6 py-15 md:py-8 2xl:py-15 max-md:py-7 max-md:gap-3  ">
        <div ref={categoryRef}>
          <DaText variant="titleSm" className="font-semibold">
            {category}
          </DaText>
        </div>
        <div ref={titleRef}>
          <DaText variant="bodyLg">
            {title}
          </DaText>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={parallaxRef} className="w-full md:max-w-[480px] 2xl:max-w-none md:mx-auto 2xl:mx-0">
      {link ? (
        <Link href={link}>
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </div>
  );
}
