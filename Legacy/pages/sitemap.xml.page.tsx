import { GetServerSideProps } from 'next';
import { allBlogs } from 'contentlayer/generated';
import { SERVICES_CONFIG } from '@/content/services';
import { WORK_CONFIG } from '@/content/work';

const SITE_URL = 'https://omlivion.com';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

const STATIC_PAGES: SitemapEntry[] = [
  { loc: '/' },
  { loc: '/services' },
  { loc: '/work' },
  { loc: '/about' },
  { loc: '/contact' },
  { loc: '/blog' },
];

function generateSitemap(): string {
  const serviceUrls: SitemapEntry[] = Object.keys(SERVICES_CONFIG).map((slug) => ({
    loc: `/${slug}`,
  }));

  const workUrls: SitemapEntry[] = Object.keys(WORK_CONFIG).map((slug) => ({
    loc: `/work/${slug}`,
  }));

  const blogUrls: SitemapEntry[] = allBlogs.map((blog) => ({
    loc: `/blog/${blog.slug}`,
    lastmod: blog.date,
  }));

  const allUrls = [...STATIC_PAGES, ...serviceUrls, ...workUrls, ...blogUrls];

  const urlElements = allUrls
    .map((page) => {
      const lastmod = page.lastmod
        ? `\n    <lastmod>${page.lastmod}</lastmod>`
        : '';
      return `  <url>
    <loc>${SITE_URL}${page.loc}</loc>${lastmod}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const sitemap = generateSitemap();

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default function SitemapPage() {
  return null;
}
