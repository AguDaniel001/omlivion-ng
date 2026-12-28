import type { MetadataRoute } from "next";
import { WORK_CONFIG } from "@/content/work";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/audit`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...Object.keys(WORK_CONFIG).map((slug) => ({
      url: `${site.url}/work/${slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
