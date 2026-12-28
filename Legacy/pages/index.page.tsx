import { GetStaticProps } from 'next';
import { allBlogs, type Blog } from 'contentlayer/generated';
import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const HeroSection = dynamic(() => import("@/components/sections/main/hero/HeroSection"), { ssr: true });
const InsightSection = dynamic(() => import("@/components/sections/main/insight/InsightSection"));
const WorkSection = dynamic(() => import("@/components/sections/main/work/WorkSection"));
const QuoteSection = dynamic(() => import("@/components/sections/main/quote/QuoteSection"));
const WhatWeDo = dynamic(() => import("@/components/sections/main/what-we-do/WhatWeDo"));

export default function Index({ blogs }: { blogs: Blog[] }) {
  return (
    <div className="flex flex-col min-h-screen  ">
        <DaMetadata pageKey="home" />
        <HeroSection />
        <WorkSection />
        <QuoteSection />
        <WhatWeDo />
        <InsightSection blogs={blogs} />
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const blogs = allBlogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return {
    props: {
      blogs,
    },
  };
};
