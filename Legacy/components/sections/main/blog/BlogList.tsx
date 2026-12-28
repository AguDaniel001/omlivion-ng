"use client";

import { useRef, useState } from "react";
import InsightCard from "@/components/composite/InsightCard";
import { useWorkSectionAnimation } from "@/hooks/useWorkSectionAnimation";
import { Section, Container, Grid } from "@/components/layout";
import DaButton from "@/components/ui/buttons/DaButton";
import type { Blog } from "contentlayer/generated";

interface BlogListSectionProps {
  blogs: Blog[];
}

export default function BlogListSection({ blogs }: BlogListSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(4);
  const increment = 4;

  useWorkSectionAnimation({
    container: containerRef,
    header: headerRef,
    title: titleRef,
    body: bodyRef,
  });

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + increment, blogs.length));
  };

  const visibleBlogs = blogs.slice(0, visibleCount);

  return (
    <section data-theme="light" ref={containerRef} className="w-full bg-white relative">
      <Section padding="none" container="none">
        <Container size="default" className="min-h-screen flex flex-col items-center w-full md:!max-w-[1040px] 2xl:!max-w-[1280px] max-md:!px-0">
          <Grid
            gap="xl"
            className="w-full z-10 mb-space-5 md:mb-space-6 grid-cols-1 md:grid-cols-2 max-md:gap-space-2 max-md:space-y-0 space-y-10 md:space-y-30"
          >
            {visibleBlogs.map((blog, index) => (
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

          {visibleCount < blogs.length && (
            <div className="mb-section-lg z-10">
              <DaButton variant="circle-plus" onClick={handleLoadMore}>
                Load more insights
              </DaButton>
            </div>
          )}
        </Container>
      </Section>
    </section>
  );
}
