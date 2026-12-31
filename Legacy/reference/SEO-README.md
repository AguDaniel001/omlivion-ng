# Omlivion SEO Implementation Guide

## Purpose

This document is the execution plan for improving the SEO of **Omlivion** at:

`https://omlivion.com`

The goal is not to add keywords everywhere. The goal is to make the site technically crawlable, semantically clear, useful to real visitors, internally well connected, and authoritative enough to compete for relevant non-branded searches.

The implementation should preserve the existing Omlivion brand, visual language, tone, URLs, and Next.js architecture unless a change is explicitly required for SEO.

---

# 1. SEO Strategy

## Primary positioning

Omlivion should establish a clear primary association around:

- Web design
- Website development
- B2B websites
- Modern business websites
- Branding and digital experiences

Supporting capabilities can include:

- UI/UX design
- Responsive web design
- Brand identity
- SEO
- Content strategy
- Research and discovery
- Motion graphics
- Analytics

Do **not** attempt to make every page rank for every service.

The homepage should establish the main agency positioning. Dedicated service pages should own individual service intents. Blog content should build topical authority and feed relevant internal links into commercial pages. Case studies should demonstrate first-hand expertise and support commercial topics.

---

# 2. Non-Negotiable SEO Rules

The agent must follow these rules throughout the implementation.

## Do

- Write for humans first.
- Keep page titles unique and descriptive.
- Keep meta descriptions unique and useful.
- Use one clear primary topic per page.
- Use natural keyword variants in real content.
- Build descriptive internal links.
- Make important pages reachable through normal HTML links.
- Keep canonical URLs absolute and correct.
- Include all indexable important URLs in the sitemap.
- Use accurate `lastmod` values.
- Keep structured data consistent with visible content.
- Use descriptive image `alt` text where alt text is appropriate.
- Create original, experience-driven content.
- Preserve existing useful content instead of deleting it without a reason.
- Validate generated metadata and structured data.

## Do not

- Do not keyword-stuff.
- Do not generate pages solely to capture keyword variations.
- Do not create thin city/location pages that exist only for SEO.
- Do not fabricate testimonials, statistics, clients, awards, or results.
- Do not buy or generate spammy backlinks.
- Do not add hidden SEO text.
- Do not use the `meta keywords` tag as a ranking strategy.
- Do not create duplicate pages for the same search intent.
- Do not change established URLs without a redirect plan.
- Do not mark pages `noindex` unless there is a deliberate indexing reason.
- Do not invent structured-data properties that are not supported by the actual business/page.

---

# 3. Current SEO Baseline

The current implementation already contains several useful foundations:

- `metadataBase = https://omlivion.com`
- canonical URLs
- `index, follow`
- Open Graph metadata
- Twitter metadata
- Organization structured data
- WebSite structured data
- Article structured data for blog posts
- Breadcrumb structured data
- `robots.txt`
- `sitemap.xml`
- service pages
- case-study/work pages
- blog posts

The existing audit also identifies several concrete issues that must be addressed:

1. Service pages are missing from the sitemap.
2. Work/case-study detail pages are missing from the sitemap.
3. All service pages currently fall back to the homepage OG image.
4. Work-detail titles can become unnecessarily long.
5. The documentation references `/og/og-home.jpg` while the actual asset is `/public/og-home.png`.
6. Facebook URLs in Organization `sameAs` are inconsistent.
7. The manifest uses `Omlivion Studios` while the core Organization identity uses `Omlivion`.
8. Sitemap `priority` and `changefreq` should not be treated as ranking levers.
9. Generic section-page titles such as `Services | Omlivion` and `Work | Omlivion` are weak search targets.
10. Service-page descriptions are too shallow to establish strong topical relevance.

Source audit:

`site-seo-meta.txt`

---

# 4. Phase 1 - Technical SEO

## 4.1 Sitemap

### Current problem

The sitemap currently includes the homepage, broad site pages, and blog posts, but does not include:

- individual service pages
- work/case-study detail pages

### Required change

Generate the sitemap dynamically from all indexable routes.

At minimum include:

```text
/
/services
/work
/about
/contact
/blog

/website-design
/ui-ux-design
/responsive-web-design
/website-development
/corporate-identity
/insights-analytics
/motion-graphics
/research-discovery
/seo-services
/content-strategy

/work/{slug}

/blog/{slug}
```

Include `/legal` only if it is intended to be indexed and useful in search. Otherwise, consider whether it should remain indexable.

### Sitemap rules

Use:

```text
loc
lastmod
```

Do not rely on:

```text
priority
changefreq
```

`lastmod` must represent the actual meaningful modification date.

Do not set every URL to today's date just to make the sitemap look fresh.

### Acceptance criteria

- Every important indexable URL appears in the sitemap.
- No 404 URLs appear.
- No redirected URLs appear as canonical sitemap URLs.
- No `noindex` pages appear.
- No duplicate URLs appear.
- Sitemap is valid XML.
- Sitemap URL is referenced by `robots.txt`.

---

# 5. Robots.txt

Current behavior:

```text
User-agent: *
Allow: /

Sitemap: https://omlivion.com/sitemap.xml
```

Keep the simple approach unless there is a real reason to disallow something.

Do not block:

- CSS
- JavaScript
- important images
- pages required to render content
- service pages
- work pages
- blog pages

Do not use `robots.txt` as a substitute for `noindex`.

---

# 6. Canonicals

Every indexable page should have one self-referencing canonical unless there is a deliberate canonical relationship.

Examples:

```text
https://omlivion.com/
https://omlivion.com/website-design
https://omlivion.com/work/vorelpay
https://omlivion.com/blog/example
```

Rules:

- Canonicals must use the preferred HTTPS URL.
- Do not include unnecessary trailing-slash variations if the application has a consistent URL convention.
- Do not canonicalize different useful pages to the homepage.
- Canonical and sitemap URL should match.
- Canonical should normally point to a 200-status URL.

---

# 7. Metadata Architecture

## 7.1 Remove reliance on meta keywords

Existing metadata contains fields such as:

```text
keywords: branding agency, website design, digital agency
```

Keep them only if the codebase needs the field for internal data consistency, but they are not an SEO ranking mechanism.

Do not spend implementation time trying to optimize the `meta keywords` tag.

The real optimization belongs in:

- title
- meta description
- H1
- page copy
- headings
- internal links
- image context
- structured data where applicable
- external references/links

---

# 8. Homepage SEO

## Current direction

The homepage already positions Omlivion around branding, websites, and digital experiences.

The homepage should become the strongest entity/positioning page on the site.

## Homepage goals

Clearly communicate:

1. What Omlivion is.
2. What Omlivion primarily does.
3. Who Omlivion serves.
4. What differentiates the agency.
5. What evidence supports the claims.
6. Where the visitor should go next.

## Recommended content hierarchy

```text
H1
Primary agency positioning

Intro
Who Omlivion helps + what the agency builds

Services
Links to the most important service pages

Selected Work
Links to case studies

Approach
How Omlivion works

Proof
Client/project evidence

Insights
Links to relevant authority-building articles

CTA
Contact / project enquiry
```

Do not turn the homepage into a giant keyword block.

---

# 9. Main Section Pages

The following pages currently have overly generic titles:

```text
Services | Omlivion
Work | Omlivion
About Us | Omlivion
Contact Us | Omlivion
Insights & Articles | Omlivion
```

Replace these with titles that communicate the page subject more clearly.

Examples:

```text
Web Design, Branding & Digital Services | Omlivion

Web Design & Branding Portfolio | Omlivion

About Omlivion - Digital Agency for Modern Brands

Contact a Web Design & Branding Agency | Omlivion

Web Design & Digital Strategy Insights | Omlivion
```

Do not copy these blindly. Confirm that the final title accurately represents the page content.

The title should be descriptive first and keyword-aware second.

---

# 10. Service Page SEO

These are high-priority commercial pages:

```text
/website-design
/ui-ux-design
/responsive-web-design
/website-development
/corporate-identity
/insights-analytics
/motion-graphics
/research-discovery
/seo-services
/content-strategy
```

## Each service page must have

### Metadata

- unique title
- unique description
- canonical
- appropriate OG image
- appropriate Twitter image
- relevant breadcrumb data

### Page content

Every service page should answer:

- What is this service?
- Who is it for?
- What problem does it solve?
- What does Omlivion actually do?
- What is included?
- What is the process?
- What deliverables are produced?
- What technologies/methods are relevant?
- Why choose Omlivion?
- Which case studies demonstrate the work?
- Which related services should visitors explore?
- What is the next step?

## Do not create thin service pages

A page should not consist of:

```text
H1
50-word description
three cards
CTA
```

and expect strong organic visibility.

The content must be useful enough to stand on its own.

---

# 11. Service Intent Map

Use the following initial intent structure.

## Website Design

Primary topic:

```text
website design
web design agency
marketing website design
business website design
B2B website design
```

Secondary concepts:

- website strategy
- information architecture
- UX
- visual design
- responsive design
- conversion
- performance

## Website Development

Primary topic:

```text
website development
web development
frontend development
business website development
B2B website development
```

Secondary concepts:

- responsive development
- performance
- accessibility
- CMS
- API integration
- maintainability

## UI/UX Design

Primary topic:

```text
UI/UX design
UX design
UI design
digital product design
```

## Responsive Web Design

Primary topic:

```text
responsive web design
mobile-friendly website
adaptive web design
```

## Brand Identity

Primary topic:

```text
brand identity design
corporate identity
visual identity
```

## SEO Services

Primary topic:

```text
SEO services
technical SEO
on-page SEO
SEO strategy
organic search
```

## Content Strategy

Primary topic:

```text
content strategy
content planning
content marketing
```

The actual copy must remain natural. Never repeat exact phrases unnaturally just because they are in this mapping.

---

# 12. Recommended Service Page Structure

Use a reusable structure while preserving each page's individual content.

```text
H1 - Clear service statement

Short positioning paragraph

Service overview

Who this is for

Problems we solve

What we deliver

Our process

Why the work matters

Relevant capabilities

Selected case studies

Related services

FAQ where genuinely useful

Strong CTA
```

Each section should earn its place.

Do not add an FAQ merely to insert keywords.

---

# 13. Case Study SEO

Current work pages include examples such as:

```text
/work/wave-trade-academy
/work/bitana
/work/vorelpay
/work/luminess
```

These should become useful search assets rather than simple portfolio screenshots.

## Recommended case-study structure

```text
Project title

Short project summary

Client / industry / project type

Challenge

Business context

Research / discovery

Information architecture

UX decisions

Visual design

Development

Performance / technical decisions

Outcome / result

Project gallery

Key lessons

Related Omlivion services

Related insights
```

Only include measurable results when they are real and can be substantiated.

Do not invent:

- conversion increases
- traffic increases
- revenue
- performance improvements
- awards
- client quotes

---

# 14. Case Study Metadata

Keep titles readable.

Avoid constructing very long strings from:

```text
hero headline + multiple tags + case study + company + industry
```

Prefer one strong subject.

Example:

```text
VorelPay Website Design Case Study | Omlivion
```

or:

```text
VorelPay Fintech Website Case Study | Omlivion
```

The final wording should match the actual case study.

Meta descriptions should summarize the actual project, not simply repeat the title.

---

# 15. Blog / Insights Strategy

Current articles are directionally good because they focus on B2B websites, conversion design, SaaS websites, and agency relationships.

Do not pivot into generic high-volume SEO filler.

Focus on expert, first-hand, decision-oriented topics.

## Priority content clusters

### B2B Websites

Examples:

```text
B2B Website Design
B2B Website Architecture
B2B Website Conversion Optimization
B2B Website Messaging
B2B Website SEO
B2B Website Redesign
B2B Landing Page Design
B2B Case Study Design
```

### SaaS

Examples:

```text
SaaS Website Design
SaaS Marketing Website
SaaS Landing Page Design
SaaS Website Conversion
SaaS Website UX
SaaS Website SEO
```

### Corporate Websites

Examples:

```text
Corporate Website Design
Corporate Website Redesign
Corporate Website Development
Corporate Website UX
Corporate Website SEO
```

### Website Performance

Examples:

```text
Website Performance
Core Web Vitals
Website Speed
Frontend Performance
Image Optimization
```

### Conversion and UX

Examples:

```text
Conversion-Focused Web Design
Website Information Architecture
Website User Experience
B2B Conversion Design
Landing Page UX
```

---

# 16. Topic Cluster Rules

Every important article should have:

- one primary search intent
- a clear title
- one H1
- useful headings
- original examples
- relevant internal links
- links to one or more appropriate service pages
- links to related articles
- links to relevant case studies where useful

The article should answer the search intent completely enough that the reader does not need to immediately search again for the basics.

---

# 17. Internal Linking System

Internal linking is a major priority.

## Required link directions

```text
Homepage
    ↓
Services
    ↓
Service pages
    ↓
Case studies
    ↓
Related articles
```

and:

```text
Blog article
    ↓
Relevant service
    ↓
Relevant case study
```

and:

```text
Case study
    ↓
Relevant service
    ↓
Relevant article
```

## Anchor text

Use descriptive anchor text.

Good:

```text
B2B website design
website development services
VorelPay fintech website case study
```

Weak:

```text
click here
learn more
this page
read more
```

"Learn more" is not forbidden, but descriptive anchors should be preferred when practical.

---

# 18. Orphan Page Prevention

No important indexable page should be orphaned.

Every:

- service page
- work page
- blog post

should be reachable from at least one relevant page through a normal internal link.

Important pages should have multiple contextual links where appropriate.

The sitemap should not be the only way a page can be discovered.

---

# 19. Heading Structure

For each page:

- use one primary H1
- use H2s for major sections
- use H3s for subsections
- do not use heading tags merely for visual styling
- preserve semantic order

Do not create multiple H1 elements simply because the design has several large text blocks.

---

# 20. Image SEO

Use meaningful alt text for informative images.

Bad:

```text
alt="Workers"
alt="Creative"
alt="Image"
alt="Design"
```

Better:

```text
alt="Omlivion web developer working on a website project"
alt="Omlivion website design process"
alt="VorelPay fintech website homepage designed by Omlivion"
```

Rules:

- Describe what the image communicates.
- Keep it concise.
- Do not keyword-stuff.
- Use `alt=""` for purely decorative images when appropriate.
- Do not use the filename as the alt text unless it is genuinely descriptive.

---

# 21. OG Images

All service pages currently reuse the homepage OG image.

Create dedicated OG images for important pages.

Recommended:

```text
og-home.png
og-website-design.png
og-website-development.png
og-ui-ux-design.png
og-brand-identity.png
og-seo.png
og-content-strategy.png
og-work-vorelpay.png
og-work-bitana.png
og-work-wave-trade-academy.png
og-work-luminess.png
```

Blog posts should continue using their individual cover images.

OG optimization primarily improves sharing and presentation. Do not treat it as a direct ranking shortcut.

---

# 22. Structured Data

Current structured data includes:

- Organization
- WebSite
- Article
- BreadcrumbList

Keep these where they are genuinely applicable.

## Organization

Use consistent:

```text
name
url
logo
sameAs
```

Add applicable business information only when it is real and current.

## WebSite

Keep the site identity consistent:

```text
Omlivion
https://omlivion.com
```

## Article

For blog posts include:

- headline
- description
- datePublished
- dateModified
- author
- image
- url

Ensure these values match visible article information.

## BreadcrumbList

Keep breadcrumb paths aligned with the actual page hierarchy.

Do not put fake or misleading breadcrumbs into structured data.

---

# 23. Entity Consistency

The audit currently has an identity inconsistency:

```text
Organization:
Omlivion
```

but:

```text
Manifest:
Omlivion Studios
```

Decide the official public brand identity and use it consistently where appropriate.

Also verify the Facebook URL mismatch in the Organization `sameAs` values.

Verify all:

- LinkedIn
- X
- Instagram
- Facebook
- website
- logo URL
- company name

No broken or incorrect social URLs.

---

# 24. Local SEO

Only implement local SEO claims that are true.

If Enugu/Nigeria is a genuine operating location or market, make the business identity consistent across:

- website
- contact page
- Organization data
- Google Business Profile
- legitimate business directories
- social/business profiles

Do not create fake location landing pages for cities where Omlivion has no real presence.

A real local page should contain useful local information, not a swapped city name.

---

# 25. Contact Page

The contact page should clearly communicate:

- who visitors are contacting
- what kinds of projects Omlivion accepts
- location/business information where appropriate
- contact methods
- expected next step

Use relevant contextual language naturally, such as:

```text
website design project
website development
brand identity
digital project
```

Do not turn the page into a keyword list.

---

# 26. About Page

The About page should build trust and entity understanding.

Include appropriate real information such as:

- what Omlivion is
- where it operates
- its focus
- approach
- capabilities
- team/founder information where appropriate
- experience
- selected work

Do not make unsupported claims such as:

```text
award-winning
world-class
industry-leading
best agency
#1
```

unless they can be substantiated.

---

# 27. Author and Editorial Trust

For blog posts, make authorship visible.

Where appropriate, show:

```text
Author
Published date
Updated date
```

Consider an author/profile page when the content strategy becomes substantial.

The author information in structured data must correspond to the actual article author.

Do not generate fake authors.

---

# 28. Content Quality Standard

Every new article or commercial page should pass this test:

### First-hand expertise

Does the page show something Omlivion actually knows or has done?

### Originality

Does it add information, analysis, examples, screenshots, frameworks, or experience beyond generic summaries?

### Search intent

Does it answer the reason someone searched?

### Business relevance

Does it naturally connect to a relevant Omlivion service?

### Reader value

Would a real potential client find the page useful even without the SEO benefit?

If the answer is no, do not publish it merely for SEO.

---

# 29. Avoid AI Content Spam

AI can assist with:

- research organization
- outlines
- metadata drafts
- content editing
- code implementation
- consistency checks

But do not use AI to mass-produce hundreds of nearly identical articles.

Each article must be:

- reviewed
- fact checked
- edited
- made specific to Omlivion
- enriched with real examples
- written around a real user problem

---

# 30. Performance and Core Web Vitals

Measure:

```text
LCP
INP
CLS
```

Target good real-world performance.

Also audit:

- image size
- image formats
- image dimensions
- lazy loading where appropriate
- font loading
- JavaScript execution
- client-side rendering
- third-party scripts
- animation cost
- layout shifts
- unused JavaScript
- CSS delivery

Do not sacrifice important UX solely to chase a synthetic score.

The target is a fast, stable, accessible website for real users.

---

# 31. Accessibility

SEO and accessibility overlap substantially.

Check:

- semantic HTML
- heading structure
- link names
- image alt text
- keyboard navigation
- focus states
- form labels
- color contrast
- button/link semantics
- meaningful page titles

Do not use invisible content just for search engines.

---

# 32. URL Rules

Keep URLs:

- lowercase
- readable
- stable
- short when possible
- descriptive
- free from unnecessary parameters

Current good examples:

```text
/website-design
/website-development
/work/vorelpay
/blog/...
```

Do not change URLs without a good reason.

If an existing URL must change:

```text
old URL
    ↓ 301 redirect
new URL
```

Then update:

- internal links
- sitemap
- canonical
- structured data
- metadata references

---

# 33. 404 and Redirects

Keep a useful 404 page.

The 404 page should:

- explain that the page was not found
- provide navigation back to useful areas
- provide links to important sections

Do not redirect every missing URL to the homepage.

Create 301 redirects only when there is a relevant destination.

---

# 34. Duplicate Content

Check for accidental duplicates involving:

- trailing slash variants
- query parameters
- alternate route aliases
- duplicated service content
- near-identical articles
- duplicate case studies
- duplicate metadata

Do not create several pages that say nearly the same thing just to target slightly different keyword phrases.

---

# 35. Search Console

Set up and monitor:

```text
Google Search Console
Google Analytics 4
Bing Webmaster Tools
```

Submit:

```text
https://omlivion.com/sitemap.xml
```

Monitor:

- indexed pages
- excluded pages
- search queries
- impressions
- clicks
- CTR
- average position
- Core Web Vitals
- crawl issues
- sitemap status
- URL Inspection
- manual actions

After major changes, use URL Inspection to confirm Google can fetch and index important pages.

---

# 36. Measurement Framework

Track SEO progress by groups, not only total traffic.

## Commercial

```text
/website-design
/website-development
/ui-ux-design
/corporate-identity
/seo-services
```

## Authority

```text
/blog/*
```

## Proof

```text
/work/*
```

Important metrics:

- impressions
- clicks
- non-branded impressions
- non-branded clicks
- average position
- CTR
- indexed pages
- organic landing pages
- qualified enquiries
- organic-assisted conversions

Traffic alone is not the goal.

Qualified business enquiries are.

---

# 37. Keyword Research Rules

Before creating or substantially changing a page:

1. Define the search intent.
2. Identify the primary topic.
3. Identify closely related terminology.
4. Review the search results.
5. Understand what type of pages rank.
6. Determine what Omlivion can genuinely offer that is better.
7. Build the page around the user need.

Do not select keywords only because they have high search volume.

A lower-volume commercial phrase can be much more valuable to an agency.

---

# 38. Search Intent Mapping

Create one canonical page for each major intent.

Example:

```text
Search intent:
website design agency
    ↓
/website-design
```

```text
Search intent:
website development
    ↓
/website-development
```

```text
Search intent:
B2B website design
    ↓
Relevant service page or dedicated B2B landing page only if the content genuinely supports it
```

```text
Search intent:
how to improve B2B website conversion
    ↓
Relevant blog article
```

Do not let five pages compete for exactly the same intent.

---

# 39. When to Create a New Landing Page

Create a new page only when:

- the search intent is materially different
- the audience/problem is materially different
- Omlivion can provide substantial unique content
- the page has a legitimate place in the site architecture
- the page can be linked naturally from relevant content

Do not create a page just because a keyword tool suggests another phrase.

---

# 40. Internal Linking Targets

Prioritize internal links to:

```text
/website-design
/website-development
/ui-ux-design
/corporate-identity
/seo-services
/work/*
```

These are commercially useful destinations.

Blog posts should support them.

---

# 41. Content-to-Service Mapping

Every article should have a declared primary service relationship.

Example:

```text
B2B website architecture
    → Website Design

B2B website conversion
    → Website Design / UI/UX Design

Website performance
    → Website Development

SaaS marketing websites
    → Website Design / Website Development

Website SEO
    → SEO Services / Website Development
```

This relationship should naturally appear in the article's internal links.

---

# 42. Recommended Content Production System

For every new article, create:

```text
Title
Search intent
Primary topic
Secondary concepts
Audience
Outline
Internal links
Relevant service
Relevant case study
Author
Publish date
Updated date
Meta title
Meta description
OG image
Canonical
```

Before publishing:

```text
[ ] Fact checked
[ ] Original insight added
[ ] Search intent satisfied
[ ] H1 checked
[ ] Heading structure checked
[ ] Internal links added
[ ] Relevant service link added
[ ] Relevant case study link added
[ ] Image alt text checked
[ ] Canonical checked
[ ] Metadata checked
[ ] Structured data checked
```

---

# 43. Technical QA Checklist

Run this before considering the SEO implementation complete.

## Crawlability

- [ ] Homepage returns 200.
- [ ] Services index returns 200.
- [ ] Every intended service page returns 200.
- [ ] Work index returns 200.
- [ ] Every intended work page returns 200.
- [ ] Blog index returns 200.
- [ ] Every intended article returns 200.
- [ ] No important page is blocked by robots.txt.

## Indexation

- [ ] No accidental `noindex`.
- [ ] Canonicals are correct.
- [ ] Sitemap contains all important indexable URLs.
- [ ] No redirected URLs are listed in sitemap.
- [ ] No 404 URLs are listed in sitemap.

## Metadata

- [ ] Every indexable page has a unique title.
- [ ] Every indexable page has a useful description.
- [ ] Titles accurately reflect visible page content.
- [ ] Descriptions accurately reflect visible page content.
- [ ] No accidental duplicate titles.
- [ ] No accidental duplicate descriptions.

## Headings

- [ ] One primary H1.
- [ ] Logical H2/H3 hierarchy.
- [ ] Headings describe page content.

## Links

- [ ] Important pages have internal links.
- [ ] No important orphan pages.
- [ ] Internal anchors are descriptive.
- [ ] No broken internal links.

## Images

- [ ] Important images have useful alt text.
- [ ] Decorative images use appropriate empty alt.
- [ ] Images are optimized.
- [ ] Dimensions are defined where appropriate.
- [ ] OG images exist.

## Structured data

- [ ] Organization validated.
- [ ] WebSite validated.
- [ ] Article validated where applicable.
- [ ] Breadcrumb validated where applicable.
- [ ] Structured data agrees with visible content.
- [ ] No fabricated information.

---

# 44. Post-Implementation Validation

After implementation:

1. Build the application.
2. Run the existing lint/type checks.
3. Crawl the production site.
4. Validate sitemap.
5. Validate robots.txt.
6. Inspect canonical URLs.
7. Inspect representative pages in Google Search Console.
8. Validate structured data.
9. Check internal links.
10. Check for 404s and redirect chains.
11. Check Core Web Vitals/performance.
12. Submit the updated sitemap.

Representative URLs to inspect:

```text
/
 /services
 /website-design
 /website-development
 /ui-ux-design
 /seo-services
 /work
 /work/vorelpay
 /blog
 /blog/b2b-sites-that-grow-pipeline-vs-just-expensive
 /about
 /contact
```

---

# 45. Suggested Implementation Order

Do not try to do every task randomly.

Execute in this order.

## Priority 1 - Technical foundation

```text
[ ] Fix sitemap
[ ] Add service pages to sitemap
[ ] Add work pages to sitemap
[ ] Remove reliance on priority/changefreq
[ ] Verify robots.txt
[ ] Verify canonicals
[ ] Fix brand/entity inconsistencies
[ ] Verify social sameAs URLs
[ ] Fix OG asset/documentation mismatch
```

## Priority 2 - Commercial pages

```text
[ ] Improve homepage search positioning
[ ] Improve Services title/description
[ ] Improve Work title/description
[ ] Improve About title/description
[ ] Improve Contact title/description
[ ] Improve Blog title/description
[ ] Rewrite service metadata
[ ] Expand thin service pages
[ ] Improve case-study metadata
[ ] Strengthen case-study content
```

## Priority 3 - Internal architecture

```text
[ ] Link services from homepage
[ ] Link relevant services from articles
[ ] Link case studies from services
[ ] Link services from case studies
[ ] Add related-content links
[ ] Eliminate orphan pages
```

## Priority 4 - Content authority

```text
[ ] Build B2B cluster
[ ] Build SaaS cluster
[ ] Build corporate website cluster
[ ] Build UX/conversion cluster
[ ] Build performance cluster
[ ] Tie articles to relevant services
[ ] Add first-hand examples
```

## Priority 5 - Entity/local

```text
[ ] Normalize Omlivion identity
[ ] Verify business information
[ ] Verify Google Business Profile if applicable
[ ] Align social profiles
[ ] Align organization data
```

## Priority 6 - Performance

```text
[ ] Audit Core Web Vitals
[ ] Optimize images
[ ] Reduce unnecessary JS
[ ] Reduce layout shifts
[ ] Improve font loading
[ ] Review animations
[ ] Review third-party scripts
```

## Priority 7 - Authority

```text
[ ] Build legitimate industry relationships
[ ] Earn relevant client links
[ ] Earn relevant mentions
[ ] Pursue credible publications/communities
[ ] Avoid spammy backlink schemes
```

---

# 46. Definition of Done

The SEO implementation is complete only when:

### Technical

- all important pages are crawlable
- all important pages are indexable
- sitemap includes all important URLs
- canonicals are correct
- robots.txt is valid
- redirects are clean
- no important orphan pages exist

### On-page

- each important page has a unique search-focused title
- each page has useful metadata
- service pages have substantial unique content
- case studies contain original project detail
- headings are semantically correct
- images are properly described
- internal linking is strong

### Structured data

- Organization is consistent
- WebSite is consistent
- Article schema is accurate
- Breadcrumb schema is accurate
- no fabricated data exists

### Content

- the site has a clear topical focus
- articles support commercial services
- content demonstrates first-hand expertise
- no mass-produced filler has been introduced

### Measurement

- Search Console is configured
- sitemap is submitted
- representative URLs have been inspected
- performance is measured
- conversion tracking is available

---

# 47. Agent Execution Rules

When implementing these changes in the codebase:

1. Inspect the existing metadata architecture before creating a second metadata system.
2. Reuse the existing metadata/registry utilities where practical.
3. Do not duplicate SEO logic across individual pages unnecessarily.
4. Preserve existing route names unless a route change is genuinely necessary.
5. Generate metadata from structured page data when possible.
6. Keep metadata data-driven.
7. Do not hardcode sitemap URLs in multiple locations if they can be generated from the same source of truth.
8. Keep service and case-study metadata close to the corresponding content data.
9. Keep canonical generation deterministic.
10. Preserve the site's design and tone.
11. Do not add visible content that feels unnatural merely for SEO.
12. Do not create fake expertise or claims.
13. Do not add SEO-only pages without a clear user purpose.
14. Validate production output, not just source code.
15. When a recommendation conflicts with an existing business requirement, preserve the business requirement and document the trade-off.

---

# 48. Recommended Data Model

Where practical, SEO data should support fields such as:

```ts
type SeoMetadata = {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  keywords?: string[];
  noindex?: boolean;
};
```

The `keywords` field may remain for compatibility, but it should not be treated as a Google ranking signal.

For pages with richer SEO requirements, consider supporting:

```ts
type PageSeo = {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
};
```

Avoid overengineering schema generation unless the project actually needs it.

---

# 49. Official References

Use the following official Google documentation when verifying implementation decisions:

- Google Search Essentials:
  https://developers.google.com/search/docs/essentials

- Creating helpful, reliable, people-first content:
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content

- Title links:
  https://developers.google.com/search/docs/appearance/title-link

- Meta descriptions / snippets:
  https://developers.google.com/search/docs/appearance/snippet

- Crawlable links:
  https://developers.google.com/search/docs/crawling-indexing/links-crawlable

- Sitemaps:
  https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview

- Robots.txt:
  https://developers.google.com/search/docs/crawling-indexing/robots/intro

- Canonicalization:
  https://developers.google.com/search/docs/crawling-indexing/canonicalization

- Organization structured data:
  https://developers.google.com/search/docs/appearance/structured-data/organization

- Breadcrumb structured data:
  https://developers.google.com/search/docs/appearance/structured-data/breadcrumb

- Article structured data:
  https://developers.google.com/search/docs/appearance/structured-data/article

- Core Web Vitals:
  https://developers.google.com/search/docs/appearance/core-web-vitals

- Google Images:
  https://developers.google.com/search/docs/appearance/google-images

- Establishing business details:
  https://developers.google.com/search/docs/appearance/establish-business-details

---

# 50. Final Principle

Do not treat this document as a keyword checklist.

The target outcome is:

```text
Technically accessible
        +
Clearly positioned
        +
Useful commercial pages
        +
Strong internal architecture
        +
Original expert content
        +
Real case-study evidence
        +
Consistent business identity
        +
Good user experience
        +
Relevant external authority
        =
Stronger organic visibility
```

SEO should make Omlivion easier for search engines to understand **because it is genuinely useful and well structured**, not because the site contains more keywords.
