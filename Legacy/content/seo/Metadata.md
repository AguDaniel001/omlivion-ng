# Next.js SEO Metadata Strategy

## Purpose

This document defines the SEO title strategy for Omlivion's website built with Next.js, TypeScript, and the App Router.

The goal is to maintain consistent branding while maximizing search engine visibility for service pages, portfolio pages, blog content, and landing pages.

---

# Core Title Format

Use the following structure for most pages:

```txt
Page Name | Omlivion
```

Examples:

```txt
Services | Omlivion
Portfolio | Omlivion
About Us | Omlivion
Contact Us | Omlivion
Blog | Omlivion
```

This format places the page keyword first, which is generally better for SEO while still reinforcing the brand.

---

# Homepage Format

The homepage is the exception.

Use a descriptive title that communicates the company's core offering.

Example:

```txt
Omlivion | Branding, Websites & Digital Experiences
```

Alternative options:

```txt
Omlivion | Creative Branding & Website Design
Omlivion | Building Brands and Digital Experiences
Omlivion | Branding, Web Design & Creative Strategy
```

---

# Service Pages

Service pages should prioritize the target keyword.

Examples:

```txt
Brand Identity Design | Omlivion
Website Design & Development | Omlivion
UI/UX Design Services | Omlivion
Creative Strategy | Omlivion
Digital Branding Services | Omlivion
```

Avoid:

```txt
Omlivion | Brand Identity Design
Omlivion | Website Design
```

because the primary keyword appears later in the title.

---

# Portfolio Pages

Examples:

```txt
Portfolio | Omlivion
Case Studies | Omlivion
Recent Work | Omlivion
```

Individual project pages:

```txt
Project Name Case Study | Omlivion
Brand Redesign for XYZ Company | Omlivion
Website Redesign for ABC Brand | Omlivion
```

---

# Blog Pages

Blog listing:

```txt
Insights & Articles | Omlivion
```

Blog posts:

```txt
How to Build a Memorable Brand Identity | Omlivion
10 Website Design Trends for Modern Brands | Omlivion
Why Every Business Needs a Strong Digital Presence | Omlivion
```

---

# Next.js Metadata Configuration

## Root Layout

```ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://omlivion.com"),

  title: {
    default: "Omlivion",
    template: "%s | Omlivion",
  },

  description:
    "Creative branding, website design, and digital experiences for modern businesses.",
};
```

---

## Standard Page Example

```ts
export const metadata = {
  title: "Services",
};
```

Output:

```txt
Services | Omlivion
```

---

## Homepage Example

```ts
export const metadata = {
  title: "Omlivion | Branding, Websites & Digital Experiences",
};
```

Because the homepage has a custom title, it should not use the global template.

---

# SEO Rules

1. Keep titles under 60 characters whenever possible.
2. Put the primary keyword first.
3. Include the Omlivion brand in every title.
4. Avoid keyword stuffing.
5. Use natural language.
6. Use the global template for consistency.
7. Create unique titles for every page.
8. Service pages should focus on service keywords.
9. Blog posts should use the article title as the SEO title.
10. The homepage should clearly communicate Omlivion's core value proposition.

---

# Recommended Omlivion Titles

```txt
Homepage:
Omlivion | Branding, Websites & Digital Experiences

Services:
Services | Omlivion

Branding:
Brand Identity Design | Omlivion

Web Design:
Website Design & Development | Omlivion

Portfolio:
Portfolio | Omlivion

About:
About Omlivion

Contact:
Contact Omlivion

Blog:
Insights & Articles | Omlivion
```
