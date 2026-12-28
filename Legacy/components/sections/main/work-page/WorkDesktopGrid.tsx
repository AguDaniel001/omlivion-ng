"use client";

import React, { useRef } from 'react';
import { Container, Section } from '@/components/layout';
import WorkTextBlock from './WorkTextBlock';
import { DaImage } from '@/components/ui/image/DaImage';
import type { DaImageName } from '@/components/ui/image/daImage.registry';
import { useImageRevealAnimation } from '@/hooks/useImageRevealAnimation';

interface WorkDesktopGridProps {
  title?: string;
  description?: string;
  leftImage: DaImageName;
  rightImage: DaImageName;
}

export default function WorkDesktopGrid({
  title,
  description,
  leftImage,
  rightImage,
}: WorkDesktopGridProps) {
  const leftClipRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightClipRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);

  useImageRevealAnimation([
    { clip: leftClipRef, image: leftImageRef },
    { clip: rightClipRef, image: rightImageRef },
  ], "top 250%");

  return (
    <Section data-theme="light" padding="lg" container="none" className='max-md:pt-0'>
      <Container size="default" className="max-md:!px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-16">
          <div className="flex flex-col gap-10 xl:gap-30 2xl:gap-60">
            <WorkTextBlock title={title} description={description} className='max-w-md md:mt-30 max-md:px-5' />
            <div ref={leftClipRef} className="overflow-hidden">
              <div ref={leftImageRef}>
                <DaImage name={leftImage} className="w-full self-end h-auto" />
              </div>
            </div>
          </div>
          <div>
            <div ref={rightClipRef} className="overflow-hidden">
              <div ref={rightImageRef}>
                <DaImage name={rightImage} className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
