"use client";

import { useRef } from "react";
import DaSectionContainer from "@/components/layout/DaSectionContainer";
import DaText from "@/components/ui/typography/DaText";
import { Spark } from "@/components/ui/Spark";
import { Circle } from "@/components/ui/Circle";
import { usePageHeroAnimation } from "@/hooks/usePageHeroAnimation";
import DaButton from "@/components/ui/buttons/DaButton";

interface PageHeroSectionProps {
  overline?: string;
  headline?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function PageHeroSection({
  overline = "We are omlivion",
  headline = "A digital agency built around the web.",
  description,
  ctaText,
  ctaHref
}: PageHeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<SVGSVGElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  const headlineWords = headline.split(" ");

  // Orchestrate animations via custom hook
  usePageHeroAnimation({
    section: sectionRef,
    overline: overlineRef,
    headline: headlineRef,
    description: descriptionRef,
    cta: ctaRef,
    spark: sparkRef,
    circle: circleRef,
  });

  return (
    <section data-theme="light" ref={sectionRef} className="relative overflow-hidden bg-white flex items-center max-md:min-h-fit  max-md:pt-16 pt-30 min-lg:h-[85vh] ">     

      <Circle ref={circleRef} size="120vh" className="absolute -bottom-30 -right-20 lg:right-0 max-md:hidden " />
      <Spark variant="sparkAfrica" color='#dcdcdc' accentColor='#dcdcdc' className="w-32 h-32 lg:w-40 lg:h-40 bottom-[40%] right-[-10%] lg:right-1/10 max-lg:right-0 max-lg:bottom-[50%] " />

      <DaSectionContainer className="relative z-10 flex flex-col items-start   da-container h-full xl:!px-0  ">

  
        <div className="relative z-10 flex flex-col lg:flex-row w-full gap-10 lg:gap-0 max-md:gap-3 ">
          <div className="w-full max-w-4xl flex-shrink-1">
            <div ref={overlineRef}>
              <DaText variant="overline" size="base" className="pb-8 lg:pb-14 ">
                {overline}
              </DaText>
            </div>
            
            <div ref={headlineRef}>
            <DaText className="flex flex-wrap max-w-3xl pl-8 max-lg:pl-0 max-lg:max-w-[400px] " size="5xl2" variant="headlineLg" color="primary">
                {headlineWords.map((word, i) => (
                  <span key={i} className="inline-block overflow-hidden mr-[0.25em] leading-[1.3]">
                    <span className="word-inner inline-block">
                      {word}
                    </span>
                  </span>
                ))}
              </DaText>
            </div>

            {ctaText && (
              <div ref={ctaRef} className="mt-8 lg:mt-4">
                <DaButton variant="circle-plus" className="text-dark" href={ctaHref}>
                  {ctaText}
                </DaButton>
              </div>
            )}
          </div>
          {description && (
          <div 
              ref={descriptionRef} 
              className="w-full max-w-full lg:max-w-[250px] max-w-[350px] text-left lg:text-right flex items-end lg:items-center"
          >
              <DaText
              className="mt-0 w-full"
              variant="bodySm"
              color="tertiary"
              >
              {description}
              </DaText>
          </div>
          )}
        </div>
          

       
      </DaSectionContainer>
    </section>
  );
}
