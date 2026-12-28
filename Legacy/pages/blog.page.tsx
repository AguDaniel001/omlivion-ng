import { GetStaticProps } from 'next';
import { allBlogs, type Blog } from 'contentlayer/generated';
import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const PageHeroSection = dynamic(() => import("@/components/sections/main/page-hero-section/PageHeroSection"), { ssr: true });
const BlogListSection = dynamic(() => import("@/components/sections/main/blog/BlogList"));
export default function BlogPage({ blogs }: { blogs: Blog[] }) {
  return (
    <div className="flex relative flex-col min-h-screen">
      <DaMetadata pageKey="blog" />
      <PageHeroSection 
        overline="Insights"
        headline="Perspectives on digital, web, and brands."
        description="Our perspective on creativity, digital, branding, and growth."
      />
      <BlogListSection blogs={blogs} />
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const blogs = allBlogs
    .map((b) => ({ ...b, coverImage: b.coverImage?.trim() ?? b.coverImage }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return {
    props: {
      blogs,
    },
  };
};
