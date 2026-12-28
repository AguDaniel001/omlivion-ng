import Head from 'next/head';
import { METADATA_CONFIG, PageKey } from '@/content/registry/metadata';
import { useRouter } from 'next/compat/router';

interface ArticleData {
  headline: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image: string;
}

interface DaMetadataProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  pageKey?: PageKey;
  serviceKey?: string;
  useTemplate?: boolean;
  canonical?: string;
  type?: 'website' | 'article';
  article?: ArticleData;
  author?: string;
  noindex?: boolean;
}

/**
 * Reusable Metadata component for Pages Router.
 * Centralizes SEO and Social metadata management using the registry.
 * Aligned with @content/seo/GeneralMetadata.md
 */
export default function DaMetadata({ 
  title, 
  description, 
  keywords,
  ogImage,
  pageKey, 
  serviceKey,
  useTemplate = true,
  canonical,
  type = 'website',
  article,
  author,
  noindex,
}: DaMetadataProps) {
  const router = useRouter();
  const asPath = router?.asPath ?? "/";
  
  let finalTitle = title;
  let finalDescription = description;
  let finalKeywords = keywords;
  let finalOgImage = ogImage;
  let finalCanonical = canonical;
  let shouldApplyTemplate = useTemplate;
  let finalNoindex = noindex ?? false;

  // If pageKey is provided, use values from registry
  if (pageKey && METADATA_CONFIG.pages[pageKey as PageKey]) {
    const config = METADATA_CONFIG.pages[pageKey as PageKey] as unknown as Record<string, string | boolean>;
    finalTitle = finalTitle || config.title as string;
    finalDescription = finalDescription || config.description as string;
    finalKeywords = finalKeywords || config.keywords as string;
    finalOgImage = finalOgImage || config.ogImage as string;
    finalCanonical = finalCanonical || config.canonicalPath as string;
    if ('useTemplate' in config) {
      shouldApplyTemplate = config.useTemplate as boolean;
    }
    if ('noindex' in config) {
      finalNoindex = config.noindex as boolean;
    }
  }

  // If serviceKey is provided, use values from registry
  if (serviceKey && (METADATA_CONFIG.services as Record<string, unknown>)[serviceKey]) {
    const config = (METADATA_CONFIG.services as Record<string, unknown>)[serviceKey] as unknown as Record<string, string>;
    finalTitle = finalTitle || config.title;
    finalDescription = finalDescription || config.description;
    finalKeywords = finalKeywords || config.keywords;
    finalOgImage = finalOgImage || config.ogImage;
  }

  // Fallbacks to defaults
  finalTitle = finalTitle || METADATA_CONFIG.default.title;
  finalDescription = finalDescription || METADATA_CONFIG.default.description;
  finalKeywords = finalKeywords || METADATA_CONFIG.default.keywords;
  finalOgImage = finalOgImage || METADATA_CONFIG.default.ogImage;
  
  // URL Construction
  const baseUrl = METADATA_CONFIG.default.baseUrl;
  const currentUrl = `${baseUrl}${asPath}`;
  const canonicalUrl = finalCanonical 
    ? (finalCanonical.startsWith('http') ? finalCanonical : `${baseUrl}${finalCanonical}`)
    : currentUrl;
  const fullOgImageUrl = `${baseUrl}${finalOgImage}`;

  // Apply title template if needed
  if (shouldApplyTemplate && finalTitle !== METADATA_CONFIG.default.title && !finalTitle.includes(METADATA_CONFIG.default.title)) {
    finalTitle = METADATA_CONFIG.default.template.replace('%s', finalTitle);
  }

  // Structured Data - Organization (always)
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": METADATA_CONFIG.default.siteName,
    "url": baseUrl,
    "logo": `${baseUrl}/assets/images/logo/omlivion-logo-light.png`,
    "sameAs": [
      "https://x.com/omlivion",
      "https://www.instagram.com/omlivionofficial/",
      "https://www.linkedin.com/company/omlivion",
      "https://web.facebook.com/profile.php?id=61592261738525"
    ]
  };

  // Structured Data - WebSite (always)
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": METADATA_CONFIG.default.siteName,
    "url": baseUrl,
  };

  // Structured Data - Article (only for blog posts)
  const articleJsonLd = article ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.headline,
    "description": finalDescription,
    "datePublished": article.datePublished,
    "dateModified": article.dateModified || article.datePublished,
    "author": [{
      "@type": "Person",
      "name": article.author,
    }],
    "image": `${baseUrl}${article.image}`,
    "url": canonicalUrl,
  } : null;

  // Structured Data - BreadcrumbList
  const pathParts = asPath.split('/').filter(Boolean);
  const breadcrumbItems = [
    { name: "Home", url: baseUrl },
    ...pathParts.map((part, i) => ({
      name: part.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      url: `${baseUrl}/${pathParts.slice(0, i + 1).join('/')}`,
    })),
  ];
  const breadcrumbJsonLd = breadcrumbItems.length > 1 ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": item.url,
    })),
  } : null;

  return (
    <Head>
      {/* Basic Metadata */}
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      {finalKeywords && <meta name="keywords" content={finalKeywords} />}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#0f0f0f" />
      {author && <meta name="author" content={author} />}
      
      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Robots */}
      <meta name="robots" content={finalNoindex ? "noindex, follow" : "index, follow"} />
      {finalNoindex && <meta name="googlebot" content="noindex, follow" />}
      
      {/* Favicons */}
      <link rel="icon" href="/favicon.ico?v=1" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=1" />
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content={METADATA_CONFIG.default.siteName} />
      <meta property="og:locale" content={METADATA_CONFIG.default.locale} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={fullOgImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={finalTitle} />
      {article && <meta property="article:published_time" content={article.datePublished} />}
      {article && <meta property="article:author" content={article.author} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={METADATA_CONFIG.default.twitterHandle} />
      <meta name="twitter:creator" content={METADATA_CONFIG.default.twitterHandle} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={fullOgImageUrl} />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
    </Head>
  );
}
