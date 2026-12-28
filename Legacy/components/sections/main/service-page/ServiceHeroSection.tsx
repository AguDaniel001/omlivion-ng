"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { DaImage } from '@/components/ui/image/DaImage';
import { DaImageName } from '@/components/ui/image/daImage.registry';
import DaSectionContainer from '@/components/layout/DaSectionContainer';
import { Stack } from '@/components/layout';
import DaText from '@/components/ui/typography/DaText';
import { Spark } from '@/components/ui/Spark';
import { Circle } from '@/components/ui/Circle';
import '@/lib/gsap/animations'; // Ensure custom eases are registered

interface ServiceHeroSectionProps {
  headline: string;
  imageName: DaImageName;
  subheadline?: string;
  description?: string;
}

export default function ServiceHeroSection({
  headline,
  imageName,
  subheadline = "We design high-end marketing websites for ambitious brands.",
  description = "Our dedicated team of graphic designers and digital designers hone in on your brand vision to develop an impactful visual language for your online presence."
}: ServiceHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const clipperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        }
      });

      // 1. Text animations - Using custom-3 for consistency with ContactSection image
      if (overlineRef.current) {
        tl.fromTo(overlineRef.current, 
          { y: 30, opacity: 0 },
          { 
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "custom-3",
          }, 0.2);
      }

      if (headlineRef.current) {
        tl.fromTo(headlineRef.current, 
          { y: 50, opacity: 0 },
          { 
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "custom-3",
          }, 0.4);
      }

      // 2. Image animations (reused logic from ContactSection)
      if (clipperRef.current && imageRef.current) {
        tl.fromTo(clipperRef.current, 
          { xPercent: -100 },
          { 
            xPercent: 0,
            duration: 1.8,
            ease: "custom-3",
          },
          0.1 // Overlap with text
        );

        tl.fromTo(imageRef.current,
          { xPercent: 100, scale: 1.2 },
          { 
            xPercent: 0,
            scale: 1,
            duration: 1.8,
            ease: "custom-3",
          },
          "<"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <DaSectionContainer ref={sectionRef} dataTheme="light" className="relative bg-bg-canvas pt-section-xl md:pt-section-lg 2xl:pt-section-xl !px-0 lg:!pl-space-5 2xl:justify-end 3xl:justify-center overflow-hidden max-md:!pb-0 ">
        {/* Background decoration */}
      <Circle className="absolute bottom-space-5 right-space-4 max-md:h-[600px] max-md:top-space-6 max-md:left-0  " />
      <Spark variant="sparkAfrica" color='#dcdcdc' accentColor='#dcdcdc' className="w-40 h-40 absolute top-space-6 right-50 z-5 pointer-events-none text-white max-md:right-0 max-md:top-section-xl " />
      <div className="w-full flex flex-col md:flex-row justify-between gap-0 lg:gap-space-5">
        
        {/* Left Column: Content Section */}
        <div className="flex flex-col w-full items-start borde lg:items-end pt-space-5 px-space-4 lg:px-0 lg:border-t lg:border-b-0 border-none z-10 ">
          <div className='flex flex-col max-w-[570px]'>
            <div ref={overlineRef} style={{ opacity: 0 }}>
              <DaText variant="overline" size="base" className="pb-space-5 ">
                Services
              </DaText>
            </div>
            <div ref={headlineRef} style={{ opacity: 0 }}>
              <DaText 
                align="left" 
                className=" lg:pl-space-5 max-lg:pb-space-5 " 
                size="5xl2" 
                variant="headlineLg" 
                color="primary"
              >
                {headline}
              </DaText>
            </div>
          </div>
        </div>

        {/* Right Column: Image Section */}
        <div className='flex flex-col w-full'>
          <div 
            ref={imageContainerRef}
            className="relative w-full lg:max-w-[50vw] aspect-[4/3] h-auto max-md:max-h-[290px] min-h-[290px] lg:h-[720px] lg:aspect-auto overflow-hidden z-10"
          >
            {/* Clipper (reveals from left to right) */}
            <div ref={clipperRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              {/* Image Container (counter-slides and zooms out) */}
              <div ref={imageRef} className="relative h-full w-full">
                <DaImage
                  name={imageName}
                  alt={headline}
                  fill
                  priority
                  className="object-cover"
                  variant="hero"
                />
              </div>
            </div>
          </div>
          <Stack gap="md" className='w-full px-space-4 lg:px-0 py-section-lg md:py-section-md 2xl:py-section-lg !pr-20'>
            <DaText className="flex flex-wrap max-w-xl" variant="titleMd" color="primary">
              {subheadline}
            </DaText>
            <DaText className="flex flex-wrap max-w-2xl " variant="bodyMd" color="primary">
              {description}
            </DaText>
          </Stack>
        </div>
      </div>
    </DaSectionContainer>
  );
}
