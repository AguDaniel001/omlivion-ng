"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGE_MAP, type DaImageName } from '@/components/ui/image/daImage.registry';
import DaSectionContainer from '@/components/layout/DaSectionContainer';
import { Stack } from '@/components/layout';
import DaText from '@/components/ui/typography/DaText';
import { Spark } from '@/components/ui/Spark';
import { Circle } from '@/components/ui/Circle';
import WorkServiceTextBlock from './WorkServiceTextBlock';
import '@/lib/gsap/animations';

interface WorkHeroSectionProps {
  headline: string;
  imageName: DaImageName;
  subheadline?: string;
  description?: string;
  overline?: string;
  services?: string[];
  roles?: string[];
}

const defaultServices = ["Website Design", "UI/UX", "Development", "Branding", "Content Strategy"];
const defaultRoles = ["Improve Brand Positioning", "Drive Engagement & Growth", "Educate Prospective Clients"];

export default function WorkHeroSection({
  headline,
  imageName,
  subheadline,
  description = "A project showcase from Omlivion Studios.",
  overline = "Case Study",
  services = defaultServices,
  roles = defaultRoles,
}: WorkHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const clipperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const image = IMAGE_MAP[imageName];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        }
      });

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

      if (clipperRef.current && imageRef.current) {
        tl.fromTo(clipperRef.current, 
          { xPercent: -100 },
          { 
            xPercent: 0,
            duration: 1.8,
            ease: "custom-3",
          },
          0.1
        );

        tl.fromTo(imageRef.current,
          { xPercent: 100, scale: 1.2, opacity: 0 },
          { 
            xPercent: 0,
            scale: 1,
            opacity: 1,
            duration: 1.8,
            ease: "custom-3",
          },
          "<"
        );
      }
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <DaSectionContainer ref={sectionRef} dataTheme="light" className="relative bg-bg-canvas pt-section-xl md:pt-section-lg 2xl:pt-section-xl !px-0 lg:!pl-space-5 2xl:justify-end 3xl:justify-center overflow-hidden max-md:!pb-0  ">
      <Circle className="absolute right-30  max-md:h-[600px] max-md:top-space max-md:left-0 -top-70  "/>
      <Spark variant="sparkAfrica" color='#dcdcdc' accentColor='#dcdcdc' className="w-40 h-40 absolute top-space-6 right-70 z-5 pointer-events-none text-white max-md:right-0 max-md:top-section-xl " />
      <div className="w-full flex  flex-col md:flex-row justify-between gap-0 lg:gap-space-5 2xl:pt-20  ">
        
        <div className="flex flex-col w-full lg:w-[40%] items-start lg:items-en pt-space-3 px-space-4 lg:px-0 z-10 2xl:w-[40%] ">
          <div className=" md:self-end md:space-y-10 2xl:space-y-30">
            <div className='flex flex-col max-w-[570px]  '>
              <div ref={overlineRef} style={{ opacity: 0 }}>
                <DaText variant="overline" size="base" className="pb-space-5 ">
                  {overline}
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

            <WorkServiceTextBlock
              services={services.join(", ")}
              roles={roles}
              className="lg:pl-space-5 space-y-10  max-lg:pb-space-5 2xl:pb-0 hidden md:block"
            />
          </div>
        </div>

        <div className='flex flex-col w-full lg:w-[56%]  '>
          <div 
            ref={imageContainerRef}
            className="relative w-full h-auto min-h-[290px] md:h-[500px] 2xl:h-[720px] max-md:aspect-[3/2] lg:aspect-auto overflow-hidden z-10"
          >
            <div ref={clipperRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              <div ref={imageRef} className="relative h-full w-full">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="object-contain object-right rounded-l-lg max-md:object-cover max-md:object-center max-md:rounded-none"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
          
          {/* VISIBLE ON MOBILE VIEW */}
          <WorkServiceTextBlock
            services={services.join(", ")}
            roles={roles}
            className="lg:pl-space-5 max-lg:pb-space-5 2xl:pb-0 md:hidden pt-10 px-6"
          />

            {/* TEXT BLOCK */}
          <Stack gap="xl" className='w-full px-space-4 lg:px-0 md:pb-0 py-section-lg md:py-section-md 2xl:py-section-lg max-w-3xl '>
            {subheadline && (
              <DaText variant="headlineSm">
                {subheadline}
              </DaText>
            )}
            <DaText className="flex flex-wrap max-w-2xl" variant="bodyMd" color="primary">
              {description}
            </DaText>
          </Stack>
        </div>
      </div>
    </DaSectionContainer>
  );
}
