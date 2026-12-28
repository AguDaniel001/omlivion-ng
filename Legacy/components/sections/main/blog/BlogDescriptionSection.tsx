
import React from 'react';
import { Section, Stack } from '@/components/layout';
import DaSectionHeader from '@/components/composite/DaSectionHeader';
import DaText from '@/components/ui/typography/DaText';

interface BlogDescriptionSectionProps {
  headline: string;
  description: string;
}

export const BlogDescriptionSection: React.FC<BlogDescriptionSectionProps> = ({ headline, description }) => {
  return (
    <div data-theme="light" className="w-full bg-bg-canvas">
      <Section padding="xl" container="default" className="md:py-section-lg 2xl:py-section-xl">
        <Stack gap="2xl" className="w-full md:gap-xl 2xl:gap-2xl">
          <DaSectionHeader 
            headline={headline}
            variant="headlineSm"
            className='z-5'
          />
          <DaText variant="bodyMd" leading="loose" className='max-w-[700px] self-end'>
            {description}
          </DaText>
        </Stack>
      </Section>
    </div>
  );
};

export default BlogDescriptionSection;