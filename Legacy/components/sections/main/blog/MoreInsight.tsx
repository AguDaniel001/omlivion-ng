"use client";

import { useRef, useState, useEffect } from "react";
import DaText from "@/components/ui/typography/DaText";
import { Section, Container, Grid, Stack } from "@/components/layout";
import InsightCard from "@/components/composite/InsightCard";
import { useWorkSectionAnimation } from "@/hooks/useWorkSectionAnimation";

interface BlogMetadata {
  id: string;
  slug: string;
  title: string;
  category: string;
  coverImage: string;
}

interface MoreInsightSectionProps {
  blogs: BlogMetadata[];
  currentCategory: string;
  currentSlug: string;
}

export default function MoreInsightSection({ blogs, currentCategory, currentSlug }: MoreInsightSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const [displayBlogs, setDisplayBlogs] = useState<BlogMetadata[]>([]);

  useWorkSectionAnimation({
    container: containerRef,
    header: headerRef,
    title: titleRef,
    body: bodyRef,
  });

  // Logic: 2 random blogs from same category, excluding current blog
  useEffect(() => {
    if (!Array.isArray(blogs) || blogs.length === 0) return;
    
    const filtered = blogs.filter(b => b && b.category === currentCategory && b.slug !== currentSlug);
    
    // If we don't have enough in the same category, take from others
    const fallback = blogs.filter(b => b && b.slug !== currentSlug && !filtered.some(f => f.slug === b.slug));
    const pool = [...filtered, ...fallback];

    if (pool.length === 0) return;

    // Shuffle and pick 2
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 2);
    setDisplayBlogs(shuffled);
  }, [blogs, currentCategory, currentSlug]);

  return (
    <section data-theme="light" ref={containerRef} className="w-full bg-bg-canvas relative">
      <Section padding="none" container="none">
        <Container size="default" className="min-h-screen flex flex-col items-center w-full md:!max-w-[1040px] 2xl:!max-w-[1280px] max-md:!px-0">
          {/* Header Section */}
          <Stack 
            className="w-full pt-section-xl md:pt-section-lg 2xl:pt-section-xl mb-space-5 max-md:px-5 "
          >
            <DaText variant="headlineSm">
              More Insights
            </DaText>
          </Stack>

          {/* Grid Container */}
          <Grid 
            gap="xl" 
            className="w-full mb-space-5 md:mb-space-6 grid-cols-1 md:grid-cols-2 max-md:gap-space-2 max-md:space-y-0 space-y-10 md:space-y-30"
          >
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
        </Container>
      </Section>
    </section>
  );
}
