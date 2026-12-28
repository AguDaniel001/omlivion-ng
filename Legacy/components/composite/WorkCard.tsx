"use client";

import { useRef } from "react";
import Link from "next/link";
import { DaImage } from "@/components/ui/image/DaImage";
import { DaImageName } from "@/components/ui/image/daImage.registry";
import DaText from "@/components/ui/typography/DaText";
import { useWorkCardAnimation } from "@/hooks/useWorkCardAnimation";

interface WorkCardProps {
  imageName: DaImageName;
  imageAlt: string;
  title: string;
  subtitle: string;
  parallax?: boolean;
  index?: number;
  priority?: boolean;
  slug?: string;
}

export default function WorkCard({
  imageName,
  imageAlt,
  title,
  subtitle,
  parallax = false,
  index = 0,
  priority = false,
  slug,
}: WorkCardProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const skewRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useWorkCardAnimation(
    {
      parallax: parallaxRef,
      container: containerRef,
      skew: skewRef,
      image: imageRef,
      title: titleRef,
      subtitle: subtitleRef,
    },
    { index, parallax }
  );

  const cardContent = (
    <div 
      ref={containerRef}
      className="group relative flex flex-col justify-end aspect-[4/5] md:aspect-[1/1] 2xl:aspect-[4/5] w-full cursor-pointer "
    >
      <div ref={skewRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none mr-5 ">
        <div ref={imageRef} className="relative h-full w-full">
          <DaImage
            name={imageName}
            alt={imageAlt}
            fill
            className="object-cover"
            variant="card"
            priority={priority}
          />
        </div>
      </div>

      <div 
        ref={textRef} 
        className=" mb-8 z-20 text-right flex-col items-end "
      >
        <div className="overflow-hidden ">
          <div ref={titleRef}>
            <DaText variant="titleLg" align="right" >
              {title}
            </DaText>
          </div>
        </div>
        <div className="overflow-hidden ">
          <div ref={subtitleRef}>
            <DaText variant="bodySm" align="right" className="opacity-90">
              {subtitle}
            </DaText>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={parallaxRef} className="w-full max-w-[550px] md:max-w-[480px] 2xl:max-w-[550px] md:mx-auto 2xl:mx-0 max-md:!pr-3 ">
      {slug ? (
        <Link href={`/work/${slug}`}>
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </div>
  );
}
