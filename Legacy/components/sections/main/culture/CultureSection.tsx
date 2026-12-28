"use client";

import React, { useRef } from 'react';
import { Spark } from '@/components/ui/Spark';
import DaSectionContainer from '@/components/layout/DaSectionContainer';
import { Stack } from '@/components/layout';
import DaSectionHeader from '@/components/composite/DaSectionHeader';
import DaText from '@/components/ui/typography/DaText';
import { useSplitScrollAnimation } from '@/hooks/useSplitScrollAnimation';
import { useCenterCircleAnimation } from '@/hooks/useCenterCircleAnimation';
import { useAnimationSettings } from '@/hooks/useAnimationSettings';
import { AnimationCategory } from '@/lib/gsap/config';

// Define the structure for our content blocks
interface ContentStep {
  id: string;
  title: string;
  text: string;
}

const stepsData: ContentStep[] = [
  {
    id: "1",
    title: "Forward Thinking",
    text: "We push the boundaries of digital design and development while balancing current trends with proven best practices. The goal is to build work that stays relevant over time."
  },
  {
    id: "2",
    title: "Always Growing",
    text: "Our team is made up of ambitious creatives and strategists, each committed to sharpening their craft and helping ambitious brands move forward."
  },
  {
    id: "3",
    title: "Work Well, Live Well",
    text: "We believe good work deserves room for life outside it. We value a healthy balance, meaningful time off, and an environment where people can do their best work."
  },
  {
    id: "4",
    title: "Detail Focused",
    text: "We care about the small things because details shape the final experience. We take a time-tested approach that puts quality, clarity, and craft ahead of quantity."
  },
  {
    id: "5",
    title: "Strong Character",
    text: "Great work takes more than skill, drive, or experience. It starts with character, thoughtful people, and a commitment to personal growth."
  },
  {
    id: "6",
    title: "Take Ownership",
    text: "An entrepreneurial mindset means everyone takes ownership and stays accountable for the work, from the first idea through to final execution."
  },
  {
    id: "7",
    title: "Stay Grounded",
    text: "We stand behind our ideas without letting ego take over. Growth comes from listening, learning, and welcoming honest feedback from teammates and clients."
  },
  {
    id: "8",
    title: "Work Hard, Live Well",
    text: "Strong work takes commitment, focus, and the occasional long day. We take the work seriously, enjoy the people we work with, and make time to celebrate the wins."
  },
];

export const CultureSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<SVGSVGElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const { isEnabled } = useAnimationSettings();
  const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

  useSplitScrollAnimation({
    container: containerRef as React.RefObject<HTMLDivElement | null>,
    header: headerRef,
    title: titleRef,
    spark: sparkRef as React.RefObject<HTMLDivElement | null>,
    sparkSpeed: 400, // Faster parallel scroll
  });

  useCenterCircleAnimation({
    circle: circleRef,
    container: containerRef,
  });

  return (
    <DaSectionContainer 
      ref={containerRef}
      dataTheme="light" 
      className={`relative w-full overflow-clip bg-bg-canvas !py-0 ${isScrollRevealEnabled ? 'min-h-[200vh]'  : 'min-h-fit'}`}
    >
      {/* Background Scaling Circle */}
      {isScrollRevealEnabled && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div 
            ref={circleRef}
            className="sticky top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-[#eeeeee] rounded-full"
          />
        </div>
      )}

      <Spark 
        ref={sparkRef}
        variant="spark2" 
        className="w-28 h-28 text-[#dcdcdc] absolute left-1/3 top-1/3 z-10 pointer-events-none max-md:hidden " 
      />
      
      <div className="da-container py-section-lg md:py-section-md 2xl:py-section-lg flex flex-col md:flex-row md:items-start relative z-10 gap-space-5">
        
        {/* Left Column - Fixed/Sticky Header (Anchors Global Context) */}
        <div className="md:w-1/2 md:sticky md:top-24 h-fit pr-0 md:pr-space-4 lg:pb-space-6">
          <DaSectionHeader 
            headline="The values behind how we work."
            headerRef={headerRef}
            titleRef={titleRef}
            variant="headlineSm"
            color="primary"
            align="left"
            maxW="100%"
            className="mx-0 mt-space-6"
          />
        </div>

        {/* Right Column - Scrollable Content (Progressive Details) */}
        <Stack gap="xl" className="md:w-1/2 pl-0 md:py-space-6">
          {stepsData.map((step) => (
            <article key={step.id} >
              <Stack gap="xs">
                <DaText variant="titleMd" size="2xl" color="primary">
                  {step.title}
                </DaText>
                <DaText variant="bodyMd" color="primary"  >
                  {step.text}
                </DaText>
              </Stack>
            </article>
          ))}
        </Stack>

      </div>
    </DaSectionContainer>
  );
};

export default CultureSection;
