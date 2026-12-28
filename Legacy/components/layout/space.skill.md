# skill.md
# Design System: Fluid Spacing & Layout Architecture

## Purpose

This skill defines the official spacing, layout, rhythm, and container architecture for the design system.

The goal is to eliminate repetitive Tailwind breakpoint spacing such as:

```tsx
className="
py-12
md:py-16
max-md:py-16
min-lg:py-24
lg:py-24
xl:py-32
"
```

and replace it with semantic design tokens and layout primitives.

---

# Core Principles

## 1. Semantic over Numeric

Never think in pixels.

Avoid:

```tsx
gap-4
gap-8
mt-12
py-20
```

Prefer:

```tsx
gap="xs"
gap="sm"
gap="md"
gap="lg"

padding="section-md"

container="content"
```

Components should express intent, not implementation.

---

## 2. Fluid by Default

All spacing tokens are fluid.

Spacing should scale smoothly across viewport sizes.

Use:

```css
clamp()
```

instead of multiple media queries whenever possible.

Avoid:

```css
16px
24px
32px
48px
```

with breakpoint jumps.

Prefer:

```css
clamp(1rem, 0.8rem + 0.75vw, 1.5rem)
```

This produces smoother layouts across:

- Mobile
- Tablet
- Laptop
- Desktop
- Ultra-wide displays

---

## 3. Design Tokens First

All spacing values must originate from tokens.

Never place raw clamp values inside components.

Bad:

```tsx
<div className="gap-[clamp(1rem,2vw,2rem)]" />
```

Good:

```tsx
<div className={spacing.stack.lg} />
```

---

## 4. Layout Primitives over Utility Soup

Avoid:

```tsx
<div
  className="
  flex
  flex-col
  gap-8
  md:gap-12
  lg:gap-16
  "
>
```

Prefer:

```tsx
<Stack gap="lg">
```

Layout primitives should encapsulate implementation.

---

# Spacing Scale

## Foundation Tokens

```css
:root {

  --space-1:
    clamp(0.5rem, 0.43rem + 0.28vw, 0.688rem);

  --space-2:
    clamp(0.75rem, 0.64rem + 0.47vw, 1.063rem);

  --space-3:
    clamp(1rem, 0.82rem + 0.75vw, 1.5rem);

  --space-4:
    clamp(1.5rem, 1.22rem + 1.2vw, 2.3rem);

  --space-5:
    clamp(2rem, 1.58rem + 1.78vw, 3.188rem);

  --space-6:
    clamp(3rem, 2.29rem + 3.01vw, 5rem);

}
```

---

# Naming Convention

Never expose implementation details.

Bad:

```ts
fluid-xs
fluid-sm
fluid-md
```

Good:

```ts
xs
sm
md
lg
xl
2xl
```

Implementation may change later.

API should remain stable.

---

# Stack Spacing

## Purpose

Vertical spacing between elements.

Ideal for:

- Text blocks
- Hero content
- Forms
- Cards
- Feature sections

Example:

```tsx
<Stack gap="md">
  <Headline />
  <Body />
  <ButtonGroup />
</Stack>
```

Token Mapping:

```ts
stack: {
  xs: "gap-space-1",
  sm: "gap-space-2",
  md: "gap-space-3",
  lg: "gap-space-4",
  xl: "gap-space-5",
  "2xl": "gap-space-6",
}
```

---

# Flow Rhythm

## Purpose

Automatic spacing between direct children.

Ideal for:

- Articles
- Rich text
- Marketing copy
- Blog content

Implementation:

```css
.flow > * + * {
  margin-top: var(--flow-space);
}
```

Usage:

```tsx
<Flow size="md">

  <Headline />

  <Paragraph />

  <Paragraph />

  <Button />

</Flow>
```

Benefits:

- No wrappers
- Cleaner markup
- Better typography rhythm

---

# Inline Spacing

## Purpose

Horizontal spacing between elements.

Ideal for:

- Button groups
- Navigation
- Chips
- Badges

Example:

```tsx
<Inline gap="sm">

  <Button />
  <Button />
  <Button />

</Inline>
```

---

# Cluster Layout

## Purpose

Wrap-aware horizontal layouts.

Ideal for:

- Tags
- Filters
- Categories
- Chip collections

Example:

```tsx
<Cluster gap="sm">

  <Tag />
  <Tag />
  <Tag />

</Cluster>
```

Behavior:

```css
display:flex;
flex-wrap:wrap;
```

---

# Grid Layout

## Purpose

Responsive content grids.

Example:

```tsx
<Grid
  gap="lg"
  columns={3}
>
```

Should handle:

- Auto-fit
- Auto-fill
- Responsive collapse

without explicit breakpoints.

---

# Section Spacing

## Purpose

Page-level vertical rhythm.

Used for:

- Hero sections
- Feature sections
- Pricing sections
- Testimonials
- Footer blocks

Tokens:

```css
--section-sm:
clamp(3rem, 2rem + 2vw, 5rem);

--section-md:
clamp(4rem, 3rem + 3vw, 7rem);

--section-lg:
clamp(6rem, 4rem + 4vw, 10rem);

--section-xl:
clamp(8rem, 6rem + 5vw, 14rem);
```

Usage:

```tsx
<Section padding="lg">
```

Never:

```tsx
py-20
md:py-28
lg:py-36
```

---

# Container System

Containers control width.

Sections control spacing.

Keep them separate.

---

## Content Container

Ideal for:

- Articles
- Blog posts
- Documentation

```tsx
container="content"
```

Max width:

```css
max-width: 720px;
```

---

## Narrow Container

Ideal for:

- Forms
- Authentication
- Pricing

```tsx
container="narrow"
```

Max width:

```css
max-width: 960px;
```

---

## Default Container

Ideal for:

- General pages

```tsx
container="default"
```

Max width:

```css
max-width: 1280px;
```

---

## Wide Container

Ideal for:

- Dashboards
- Data-heavy pages

```tsx
container="wide"
```

Max width:

```css
max-width: 1440px;
```

---

## Full Container

Ideal for:

- Full-bleed sections

```tsx
container="full"
```

Max width:

```css
100%
```

---

# Container Padding

Use fluid horizontal padding.

```css
--container-padding:
clamp(
  1rem,
  2vw,
  4rem
);
```

Usage:

```tsx
container-padding
```

Never:

```tsx
px-4
sm:px-6
lg:px-8
xl:px-12
```

---

# Layout Components

## Stack

Vertical layout primitive.

```tsx
<Stack
  gap="lg"
  align="center"
>
```

---

## Inline

Horizontal layout primitive.

```tsx
<Inline
  gap="sm"
  align="center"
>
```

---

## Cluster

Wrapping inline layout.

```tsx
<Cluster gap="sm">
```

---

## Flow

Typography rhythm layout.

```tsx
<Flow size="md">
```

---

## Grid

Responsive grid primitive.

```tsx
<Grid
  columns={3}
  gap="lg"
/>
```

---

## Section

Page-level spacing primitive.

```tsx
<Section
  padding="lg"
  container="default"
>
```

---

# Decision Rules

When spacing elements vertically:

```tsx
Stack
```

When spacing article content:

```tsx
Flow
```

When spacing items horizontally:

```tsx
Inline
```

When items may wrap:

```tsx
Cluster
```

When creating page sections:

```tsx
Section
```

When creating card collections:

```tsx
Grid
```

---

# Anti-Patterns

Avoid:

```tsx
gap-8
mt-12
mb-20
py-24
px-8

md:gap-12
lg:gap-16
```

Avoid:

```tsx
gap-[42px]
```

Avoid:

```tsx
mt-[clamp(...)]
```

Avoid:

```tsx
magic numbers
```

---

# Goal

A developer should be able to build entire pages using:

```tsx
<Section>

<Container>

<Stack>

<Flow>

<Inline>

<Grid>

<DaTypography>

</Container>

</Section>
```

without writing a single responsive spacing media query.