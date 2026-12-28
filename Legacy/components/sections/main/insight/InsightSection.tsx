"use client";

import { useRef } from "react";
import DaText from "@/components/ui/typography/DaText";
import DaSectionContainer from "../../../layout/DaSectionContainer";
import { Stack, Grid } from "@/components/layout";
import InsightCard from "@/components/composite/InsightCard";
import DaButton from "@/components/ui/buttons/DaButton";
import { useWorkSectionAnimation } from "@/hooks/useWorkSectionAnimation";
import type { Blog } from "contentlayer/generated";

interface InsightSectionProps {
  blogs: Blog[];
}

export default function InsightSection({ blogs }: InsightSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useWorkSectionAnimation({
    container: containerRef,
    header: headerRef,
    title: titleRef,
    body: bodyRef,
  });

  // Render top 4 blogs
  const displayBlogs = blogs.slice(0, 4);

  return (
    <section data-theme="light" ref={containerRef} className="w-full bg-white relative">
      <DaSectionContainer className="min-h-screen flex flex-col items-center w-full py-0 max-md:!px-0 max-md:!pt-5 max-md:!pb-0 ">
        {/* Header Section */}

        <Stack ref={headerRef} gap="xs" className="da-container  mb-space-6 max-md:!px-5 max-md:pt-space-2">
          <div className="overflow-hidden">
            <div ref={titleRef}>
              <DaText variant="headlineSm">
                Latest Insight
              </DaText>
            </div>
          </div>
          <div className="overflow-hidden">
            <div ref={bodyRef}>
              <DaText variant="bodyMd">
                Ideas and perspectives on digital, design, and growth.
              </DaText>
            </div>
          </div>
        </Stack>

        {/* Grid Container mapping the config data */}
        <Grid className="grid-cols-1 md:grid-cols-2 da-container md:!max-w-[1040px] 2xl:!max-w-[1200px] mb-space-6 max-md:!max-w-[480px]" gap="xl">
          {displayBlogs.map((blog, index) => (
            <InsightCard
              key={blog.id}
              index={index}
              category={blog.category}
              title={blog.title}
              imageSrc={blog.coverImage}
              imageAlt={blog.title}
              parallax={index % 2 !== 0}
              link={`/blog/${blog.slug}`}
            />
          ))}
        </Grid>

        <div className="2xl:mb-section-lg max-md:bg-bg-canvas max-md:mb-0 max-md:py-space-5 max-md:w-full max-md:justify-center max-md:flex">
        {/* <div className="mb-section-xl md:mb-section-lg 2xl:mb-section-xl max-md:bg-bg-canvas max-md:mb-0 max-md:py-space-5 max-md:w-full max-md:justify-center max-md:flex"> */}
          <DaButton variant="circle-plus" href="/blog" className=" text-text-primary ">
            View more insights
          </DaButton>
        </div>
        
      </DaSectionContainer>
    </section>
  );
}
