"use client";

import React, { useRef } from 'react';
import { Container, Section } from '@/components/layout';
import WorkTextBlock from './WorkTextBlock';
import { DaImage } from '@/components/ui/image/DaImage';
import type { DaImageName } from '@/components/ui/image/daImage.registry';
import { useImageRevealAnimation } from '@/hooks/useImageRevealAnimation';

interface WorkMobileGridProps {
  title?: string;
  description?: string;
  leftImage: DaImageName;
  rightImages: [DaImageName, DaImageName];
}

export default function WorkMobileGrid({
  title,
  description,
  leftImage,
  rightImages,
}: WorkMobileGridProps) {
  const leftClipRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const right1ClipRef = useRef<HTMLDivElement>(null);
  const right1ImageRef = useRef<HTMLDivElement>(null);
  const right2ClipRef = useRef<HTMLDivElement>(null);
  const right2ImageRef = useRef<HTMLDivElement>(null);

  useImageRevealAnimation([
    { clip: leftClipRef, image: leftImageRef },
    { clip: right1ClipRef, image: right1ImageRef },
    { clip: right2ClipRef, image: right2ImageRef },
  ]);

  return (
    <Section data-theme="light" padding="lg" container="none" className='max-md:pt-0'>
      <Container size="default" className="max-md:!px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-16 2xl:gap-40">
          <div className="flex flex-col gap-10 xl:gap-30 2xl:gap-60">
            <WorkTextBlock title={title} description={description} className='max-w-md md:mt-30 max-md:px-5' />
            <div ref={leftClipRef} className="overflow-hidden  xl:self-end">
              <div ref={leftImageRef} >
                <DaImage name={leftImage} className="w-full max-md:max-w-none max-w-[410px] !self-end h-auto" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5 2xl:gap-30">
            <div ref={right1ClipRef} className="overflow-hidden">
              <div ref={right1ImageRef} className="flex justify-center">
                <DaImage name={rightImages[0]} className="w-full max-w-[410px] h-auto" />
              </div>
            </div>
            <div ref={right2ClipRef} className="overflow-hidden">
              <div ref={right2ImageRef} className="flex justify-center">
                <DaImage name={rightImages[1]} className="w-full max-w-[410px] h-auto" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
