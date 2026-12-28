import React from 'react';
import { Section } from '@/components/layout';
import WorkTextBlock from './WorkTextBlock';
import { IMAGE_MAP, type DaImageName } from '@/components/ui/image/daImage.registry';

interface WorkDesignSectionProps {
  title?: string;
  description?: string;
  imageName: DaImageName;
  textSectionClassName?: string;
}

export default function WorkDesignSection({
  title,
  description,
  imageName,
  textSectionClassName,
}: WorkDesignSectionProps) {
  const image = IMAGE_MAP[imageName];

  return (
    <>
      <Section padding="none" className={textSectionClassName} container="default">
        <WorkTextBlock title={title} description={description} />
      </Section>

      <Section padding="lg" container="default" data-theme="light" className="max-md:pt-10">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-auto"
          loading="lazy"
        />
      </Section>
    </>
  );
}
