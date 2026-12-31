import { GetStaticPaths, GetStaticProps } from 'next';
import { allBlogs, type Blog } from 'contentlayer/generated';
import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const BlogContentSection = dynamic(() => import("@/components/sections/main/blog/BlogContentSection"));
const BlogDescriptionSection = dynamic(() => import("@/components/sections/main/blog/BlogDescriptionSection"));
const BlogHeroSection = dynamic(() => import("@/components/sections/main/blog/BlogHeroSection"), { ssr: true });
const MoreInsightSection = dynamic(() => import("@/components/sections/main/blog/MoreInsight"));

interface BlogMetadata {
  id: string;
  slug: string;
  title: string;
  category: string;
  coverImage: string;
}

export default function BlogPostPage({ blog, allBlogs }: { blog: Blog, allBlogs: BlogMetadata[] }) {
  if (!blog) return null;

  return (
    <div key={blog._id} className="flex flex-col min-h-screen">
      <DaMetadata 
        title={blog.title} 
        description={blog.description} 
        ogImage={blog.coverImage}
        canonical={`/blog/${blog.slug}`}
        type="article"
        author={blog.author || "Omlivion"}
        article={{
          headline: blog.headline,
          datePublished: blog.date,
          author: blog.author || "Omlivion",
          image: blog.coverImage,
        }}
      />
      <BlogHeroSection
        overline={blog.category}
        headline={blog.title}
        imageSrc={blog.coverImage}
      />
      <BlogDescriptionSection 
        headline={blog.headline}
        description={blog.description}
      />
      <BlogContentSection code={blog.body.code} />
      <MoreInsightSection 
        key={`related-${blog._id}`}
        blogs={allBlogs} 
        currentCategory={blog.category} 
        currentSlug={blog.slug} 
      />
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: allBlogs.map((b) => ({ params: { slug: b.slug } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const blog = allBlogs.find((b) => b.slug === params?.slug);

  if (!blog) {
    return {
      notFound: true,
    };
  }

  // Normalise coverImage/author - trim trailing CR from Windows CRLF line endings in MDX frontmatter
  const normalise = (b: Blog) => ({
    ...b,
    coverImage: b.coverImage?.trim() ?? b.coverImage,
    author: b.author?.trim() ?? b.author,
  });

  // Pass only necessary metadata for the "More Insights" section
  const blogsMetadata = allBlogs.map((b) => {
    const nb = normalise(b);
    return {
      id: nb.id,
      slug: nb.slug,
      title: nb.title,
      category: nb.category,
      coverImage: nb.coverImage,
    };
  });

  return {
    props: {
      blog: normalise(blog),
      allBlogs: blogsMetadata,
    },
  };
};
