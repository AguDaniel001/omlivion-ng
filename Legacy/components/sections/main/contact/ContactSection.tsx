
"use client";

import React, { useLayoutEffect, useRef } from 'react';
import { DaImage } from '@/components/ui/image/DaImage';
import gsap from 'gsap';
import DaSectionContainer from '@/components/layout/DaSectionContainer';
import { Stack } from '@/components/layout';
import DaText from '@/components/ui/typography/DaText';
import DaLink from '@/components/ui/links/DaLink';
import '@/lib/gsap/animations'; // Ensure custom eases are registered
import { Spark } from '@/components/ui/Spark';
import { Circle } from '@/components/ui/Circle';
import { ContactForm } from './ContactForm';

export default function ContactSection() {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const clipperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (clipperRef.current && imageRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: imageContainerRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          }
        });

        tl.fromTo(clipperRef.current, 
          { xPercent: -100 },
          { 
            xPercent: 0,
            duration: 1.8,
            ease: "custom-3",
          }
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
    });

    return () => ctx.revert();
  }, []);

  return (
    <DaSectionContainer dataTheme="light" className="relative bg-bg-grey min-h-screen pt-section-xl md:pt-section-lg 2xl:pt-section-xl pb-section-xl md:pb-section-lg 2xl:pb-section-xl !px-0 lg:!pl-space-5 2xl:justify-end 3xl:justify-center overflow-hidden">
        {/* Background decoration */}
      <Circle className="absolute bottom-space-5 right-space-4 max-md:hidden " />
      <Spark variant="sparkAfrica" color='#dcdcdc' accentColor='#dcdcdc' className="w-40 h-40 absolute top-space-6 right-50 z-5 pointer-events-none max-md:right-0 max-md:top-[13em] " />
      <div className="w-full flex flex-col lg:flex-row justify-between gap-0 md:gap-section-lg 2xl:gap-section-xl pt-space-6">
        
        {/* Left Column: Form Section */}
        <div className="flex flex-col w-full items-start lg:items-end px-space-4 lg:px-0 z-10">
          <Stack gap="xl" className="max-w-xl w-full">
            <Stack gap="sm">
              <DaText variant="headlineSm" tag="h1">
                Tell us what you’re building.
              </DaText>
              
              <DaText variant="bodyMd" color="secondary">
                Whether you need a new website, a brand that feels like you, tell us and We’ll show you the next step. If you prefer,{' '}
                <DaLink 
                  registryKey="emails.hello" 
                  unstyled 
                  className="text-text-brand hover:underline transition-colors"
                >
                  reach out to us directly by email
                </DaLink>
                .
              </DaText>
            </Stack>

            <ContactForm />
          </Stack>
        </div>

        {/* Right Column: Office Image Section */}
        <div className='flex flex-col w-full'>
          <div 
            ref={imageContainerRef}
            className="relative hidden lg:block w-full lg:max-w-[50vw] h-screen overflow-hidden z-10"
          >
            {/* Clipper (reveals from left to right) */}
            <div ref={clipperRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              {/* Image Container (counter-slides and zooms out) */}
              <div ref={imageRef} className="relative h-full w-full">
                <DaImage
                  name="office-space"
                  fill
                  priority
                  className="object-cover"
                  variant="hero"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DaSectionContainer>
  );
}
