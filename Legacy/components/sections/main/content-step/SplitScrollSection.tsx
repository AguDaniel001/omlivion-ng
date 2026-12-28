"use client";

import React, { useRef } from 'react';
import { Circle } from '@/components/ui/Circle';
import { Spark } from '@/components/ui/Spark';
import DaSectionContainer from '@/components/layout/DaSectionContainer';
import { Stack } from '@/components/layout';
import DaSectionHeader from '@/components/composite/DaSectionHeader';
import DaText from '@/components/ui/typography/DaText';
import { useSplitScrollAnimation } from '@/hooks/useSplitScrollAnimation';
import MotionGraphic from '@/components/ui/MotionGraphic';

// Legacy blueprint copy: Process (Split Scroll)
interface ContentStep {
  number: string;
  title: string;
  text: string;
  motion?: string;
}

const stepsData: ContentStep[] = [
  {
    number: '01',
    title: 'Discover',
    text: "Our goal is to understand each client's business, its market, and the environment it operates in. We study the target audience and how people will interact with the digital products we create.",
    motion: '/assets/lottie/motion-1.json',
  },
  {
    number: '02',
    title: 'Strategize',
    text: 'Our planning process turns research into a focused set of actions tied to business goals. We use what we learn to build a clear blueprint for attracting traffic and turning visitors into qualified leads.',
    motion: '/assets/lottie/motion-2.json',
  },
  {
    number: '03',
    title: 'Execute',
    text: 'With a clear direction in place, we move into production. We create engaging digital experiences and support them with clean, scalable code built to perform across devices.',
    motion: '/assets/lottie/motion-3.json',
  },
  {
    number: '04',
    title: 'Launch',
    text: 'At launch, we turn the approved creative into a complete digital experience and take it live. Implementation can bring together design, development, and search marketing depending on the needs of the project.',
    motion: '/assets/lottie/motion-4.json',
  },
  {
    number: '05',
    title: 'Evolve',
    text: 'We use meaningful metrics to track and understand performance. This shows us what worked, what needs attention, and where new strategies can help us move closer to your business goals.',
    motion: '/assets/lottie/motion-5.json',
  },
];

export const SplitScrollSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<SVGSVGElement>(null);

  useSplitScrollAnimation({
    container: containerRef as React.RefObject<HTMLDivElement | null>,
    header: headerRef,
    title: titleRef,
    spark: sparkRef as React.RefObject<HTMLDivElement | null>,
    sparkSpeed: 400, // Faster parallel scroll
  });

  return (
    <DaSectionContainer 
      ref={containerRef}
      dataTheme="dark" 
      className="relative min-h-screen w-full overflow-clip bg-bg-dark"
    >
      <Circle size="120vh" className="absolute -left-1/6 top-0" />
      <Spark 
        ref={sparkRef}
        variant="spark1" 
        className="w-28 h-28 absolute left-1/3 top-1/3 z-10 pointer-events-none text-white" 
      />
      
      <div className="max-w-6xl mx-auto py-0 flex flex-col md:flex-row md:items-start relative gap-space-5 w-full">
        
        {/* Left Column - Fixed/Sticky Header (Anchors Global Context) */}
        <div className="md:w-1/2 md:sticky md:top-24 h-fit pr-0 md:pr-space-4">
          <DaSectionHeader 
            headline="How we work"
            headerRef={headerRef}
            titleRef={titleRef}
            variant="headlineSm"
            color="white"
            align="left"
            maxW="100%"
            className="mx-0 mt-space-6 mb-space-6 max-md:mt-0 "
          />
        </div>

        {/* Right Column - Scrollable Content (Progressive Details) */}
        <Stack gap="2xl" className="md:w-1/2 pl-0 md:pl-space-4 py-section-sm md:gap-xl 2xl:gap-2xl">
          {stepsData.map((step) => (
            <article key={step.number} className="max-w-md max-sm:mr-0 ">
              <Stack gap="xl">
                {/* MotionGraphic mapped per step */}
                {step.motion && (
                  <div className="w-full max-w-[190px] max-md:w-[80px]">
                    <MotionGraphic src={step.motion} width={110} height={120} />
                  </div>
                )}
                <Stack gap="xs" className='max-md:mr-20'>
                  <DaText variant="titleMd" color="white">
                    {step.number} {step.title}
                  </DaText>
                  <DaText variant="bodyMd" color="white" leading='relaxed'>
                    {step.text}
                  </DaText>
                </Stack>
              </Stack>
            </article>
          ))}
        </Stack>

      </div>
    </DaSectionContainer>
  );
};

export default SplitScrollSection;
