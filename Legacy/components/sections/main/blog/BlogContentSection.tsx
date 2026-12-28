import React from 'react';
import { Section } from '@/components/layout';
import { MdxRenderer } from '@/components/mdx/mdx-renderer';

interface BlogContentSectionProps {
  code: string;
}

export const BlogContentSection: React.FC<BlogContentSectionProps> = ({ code }) => {
  return (
    <div data-theme="light" className="w-full">
      <Section padding="xl" container="default" className="flex flex-col items-center md:py-section-lg 2xl:py-section-xl">
        <div className="w-full max-w-[900px] flex flex-col">
          <MdxRenderer code={code} />
        </div>
      </Section>
    </div>
  );
};

export default BlogContentSection;
