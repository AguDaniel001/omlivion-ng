"use client";

import React, { useRef } from 'react';
import { Section, Stack, Grid } from '@/components/layout';
import DaSectionHeader from '@/components/composite/DaSectionHeader';
import DaText from '@/components/ui/typography/DaText';
import { usePartnerSectionAnimation } from '@/hooks/usePartnerSectionAnimation';
import { DaImage } from '@/components/ui/image/DaImage';

/**
 * PartnerSection refactored to follow the design system and ensure responsiveness.
 * Uses layout components (Section, Grid, Stack) and fluid spacing tokens.
 */
export const PartnerSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  // Initialize scroll-triggered animations
  usePartnerSectionAnimation({
    container: containerRef,
    header: headerRef,
    title: titleRef,
    image: imageRef,
    options: optionsRef,
  });

  return (
    <div data-theme="light" ref={containerRef} className="w-full">
      <Section padding="xl" container="default" className="md:py-section-lg 2xl:py-section-xl">
        {/* Content Layout: Grid for responsiveness */}
        <Grid 
          columns={1}
          gap="2xl"
          className="lg:grid-cols-12 max-lg:!pl-0 items-end md:gap-xl 2xl:gap-2xl"
        >
          {/* Left Side: Header + Image Wrapper for mobile reversal */}
          <div className="lg:col-span-7 flex flex-col max-lg:flex-col-reverse gap-space-5 lg:gap-0">
            <DaSectionHeader 
              headline="Ways we can work together"
              variant="headlineSm"
              maxW="500px"
              className="z-10 lg:translate-y-10 max-lg:translate-y-0 max-lg:px-6"
              headerRef={headerRef}
              titleRef={titleRef}
            />

            {/* Image Container: Full width on mobile (no px, no rounded/shadow on mobile) */}
            <div 
              ref={imageRef}
              className="relative aspect-[5/3] w-full md:max-w-2xl 2xl:max-w-3xl h-auto overflow-hidden rounded-sm bg-white shadow-subtle ml-10 max-lg:ml-0"
            >
              <DaImage
                name="woman-thinking"
                fill
                className="object-cover"
                variant="card"
                priority
              />
            </div>
          </div>

          {/* Right: Service Options */}
          <Stack 
            ref={optionsRef}
            gap="2xl"
            className="lg:col-span-5 w-full lg:max-w-[400px] lg:ml-auto max-lg:px-6 md:gap-xl 2xl:gap-2xl"
          >
            
            {/* Option 1: Project-Based */}
            <Stack gap="xs" className="partner-option">
              <DaText variant="titleMd" tag="h3" tracking="tight">
                Project-Based
              </DaText>
              <DaText variant="bodyMd" weight="light" leading="relaxed">
                For one-time needs that call for a focused, agile approach, we work with your
                team around a clear brief, budget, scope, and timeline.
              </DaText>
            </Stack>

            {/* Option 2: Agency of Record */}
            <Stack gap="xs" className="partner-option">
              <DaText variant="titleMd" tag="h3" tracking="tight">
                Agency of Record
              </DaText>
              <DaText variant="bodyMd" weight="light" leading="relaxed">
                A strong fit for teams with ongoing design needs, so we work alongside you
                to deliver the creative work required to support your marketing and 
                growth efforts.
              </DaText>
            </Stack>

          </Stack>
        </Grid>
      </Section>
    </div>
  );
};

export default PartnerSection;

