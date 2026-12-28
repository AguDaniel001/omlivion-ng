# Next.js Complete Metadata & SEO Skill

## Purpose

This document defines the standard metadata architecture for Omlivion websites built with Next.js App Router, TypeScript, and Tailwind CSS.

The goal is to ensure:

* Search engine optimization
* Social media sharing optimization
* Brand consistency
* Rich previews
* Mobile support
* Accessibility
* Indexing control

---

# Metadata Hierarchy

Priority order:

```txt
1. Page Title
2. Meta Description
3. Open Graph
4. Twitter Card
5. Canonical URL
6. Favicons
7. Web Manifest
8. Robots Rules
9. Structured Data
10. Social Preview Images
```

---

# Required Homepage Metadata

Every homepage should include:

```ts
title
description
keywords
metadataBase
openGraph
twitter
icons
manifest
robots
alternates
```

---

# Title

Example:

```txt
Omlivion | Branding, Websites & Digital Experiences
```

Guidelines:

* Under 60 characters
* Brand included
* Main services included
* Human-readable

---

# Meta Description

Example:

```txt
Omlivion creates memorable brands, modern websites, and digital experiences that help businesses grow online.
```

Guidelines:

* 140–160 characters
* Unique per page
* Include service keywords naturally

---

# Canonical URL

Prevents duplicate-content issues.

Example:

```ts
alternates: {
  canonical: "/"
}
```

Generated:

```html
<link rel="canonical" href="https://omlivion.com" />
```

---

# Open Graph (Facebook, LinkedIn, Discord, Slack)

Controls preview cards when URLs are shared.

Example:

```ts
openGraph: {
  title: "Omlivion | Branding, Websites & Digital Experiences",
  description:
    "Creative branding and website design for modern businesses.",
  url: "https://omlivion.com",
  siteName: "Omlivion",
  locale: "en_US",
  type: "website",
}
```

---

# Open Graph Image

Most important social-sharing asset.

Recommended size:

```txt
1200 × 630px
```

File location:

```txt
/public/og-home.png
```

Example:

```ts
images: [
  {
    url: "/og-home.png",
    width: 1200,
    height: 630,
    alt: "Omlivion Branding and Website Design",
  },
]
```

---

# Twitter Card

Even though Twitter/X often uses Open Graph data, define it explicitly.

Example:

```ts
twitter: {
  card: "summary_large_image",
  title: "Omlivion",
  description:
    "Creative branding and website design.",
  images: ["/og-home.png"],
}
```

---

# Favicon System

Recommended favicon files:

```txt
/public/favicon.ico
/public/favicon-16x16.png
/public/favicon-32x32.png
/public/apple-touch-icon.png
```

Metadata:

```ts
icons: {
  icon: "/favicon.ico",
  shortcut: "/favicon.ico",
  apple: "/apple-touch-icon.png",
}
```

---

# Social Media Profile Links

Not displayed directly in metadata.

Use structured data instead.

Example profiles:

```txt
Instagram
LinkedIn
X
Behance
Dribbble
YouTube
```

---

# Web Manifest

Required for modern browsers and installable websites.

Location:

```txt
/public/site.webmanifest
```

Example:

```json
{
  "name": "Omlivion",
  "short_name": "Omlivion",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000"
}
```

Metadata:

```ts
manifest: "/site.webmanifest"
```

---

# Theme Color

Controls browser UI colors.

Example:

```ts
themeColor: "#0f0f0f"
```

Useful on:

* Android Chrome
* PWAs
* Mobile browsers

---

# Robots Rules

Controls crawler behavior.

Example:

```ts
robots: {
  index: true,
  follow: true,
}
```

Production:

```txt
index = true
follow = true
```

Development:

```txt
index = false
follow = false
```

---

# Sitemap

Generate automatically.

Example:

```txt
/sitemap.xml
```

Include:

* Homepage
* Services
* Portfolio
* Blog
* Case Studies

---

# Robots.txt

Example:

```txt
User-agent: *
Allow: /

Sitemap: https://omlivion.com/sitemap.xml
```

---

# Structured Data (Schema.org)

Highly recommended.

Organization schema:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Omlivion",
  "url": "https://omlivion.com",
  "logo": "https://omlivion.com/assets/images/logo/omlivion-logo-light.png"
}
```

Benefits:

* Rich search results
* Brand recognition
* Better indexing

---

# Images SEO

Every image should have:

```txt
alt
width
height
loading
```

Example:

```tsx
<Image
  src="/branding-project.jpg"
  alt="Brand identity project for technology company"
  width={1600}
  height={900}
/>
```

Never use:

```txt
image
photo
graphic
logo
```

as generic alt text.

---

# Home Page Social Assets

Recommended assets:

```txt
/favicon.ico

/apple-touch-icon.png

/og-home.png

/og-services.png

/og-portfolio.png

/site.webmanifest


/assets/images/logo/omlivion-logo-light.png

/assets/images/logo/omlivion-logo-dark.png

/assets/images/logo/omlivion-logo-light.png
```

---

# Omlivion Metadata Checklist

Homepage:

✓ SEO Title

✓ Meta Description

✓ Canonical URL

✓ Open Graph

✓ Twitter Card

✓ Open Graph Image

✓ Favicon

✓ Apple Touch Icon

✓ Manifest

✓ Robots

✓ Sitemap

✓ Structured Data

✓ Theme Color

✓ Logo

✓ Social Media Profiles

✓ Image Alt Text

✓ Mobile Metadata

✓ Rich Sharing Preview

This checklist should be considered the minimum metadata standard for every Omlivion project.
