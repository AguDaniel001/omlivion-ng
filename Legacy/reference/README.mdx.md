# How I Created the Legal Pages (Terms & Privacy Policy)

This document walks through how the **Terms & Services** (`/terms`) and **Privacy Policy** (`/privacy`) pages were built in this VorelPay landing project. Everything is data-driven: legal text lives in small `.data.ts` files as markdown strings, and a single reusable layout renders any document with a sticky table-of-contents sidebar and scroll-spy highlighting.

## Tech Stack

- **React 19** + **Vite 7** + **TypeScript**
- **TanStack Router** (file-based routing, auto-generated route tree)
- **react-markdown** + **remark-gfm** to render each section's markdown content
- **Tailwind CSS v4** for styling
- **GSAP** for header entrance animations (via `PageHeader`)

## Architecture Overview

The legal stack is split into these layers:

```
src/
├── pages/
│   ├── Terms.tsx                 ← page component for /terms
│   └── Privacy.tsx               ← page component for /privacy
├── routes/
│   ├── terms.tsx                 ← TanStack file route for /terms
│   └── privacy.tsx               ← TanStack file route for /privacy
└── components/
    └── section/
        └── main/
            └── legal/            ← reusable legal document engine
                ├── types.ts                 (DocumentSection / DocumentConfig types)
                ├── DocumentLayout.tsx       (reusable layout: sidebar + content)
                ├── MarkdownRenderer.tsx     (react-markdown wrapper)
                ├── terms.config.ts          (composes Terms sections)
                ├── privacy.config.ts        (composes Privacy sections)
                ├── terms_sections/          (Terms content data files)
                └── privacy_sections/        (Privacy content data files)
```

The flow looks like this:

```
navigation (nav / footer / mobile)          →  /terms  or  /privacy
    routes/terms.tsx  or  routes/privacy.tsx →  pages/Terms.tsx  or  pages/Privacy.tsx
        PageHeader                           →  animated page title
        DocumentSection (DocumentLayout)     →  renders the legal document
            sorted sections in sidebar       →  scroll-spy highlights active
            section content (markdown)       →  MarkdownRenderer
```

## Step 1 - Define the shared types

`src/components/section/main/legal/types.ts`

```ts
export interface DocumentSection {
  id: string
  title: string
  content: string
}

export interface DocumentConfig {
  title: string
  lastUpdated: string
  readTime: string
  // introduction: string
  sections: DocumentSection[]
}
```

Every legal document is a list of sections. Each section has a stable `id` (used for scroll-spy and anchor scrolling), a `title` shown in the sidebar, and a `content` string written in markdown.

## Step 2 - Write the content as data files

Each section of legal text lives in its own file under `terms_sections/` and `privacy_sections/`. Content is a template-literal markdown string, so you get bold, lists, headings, and links for free.

Example - simple paragraph section (`terms_sections/intellectualProperty.data.ts`):

```ts
import type { DocumentSection } from "../types";


export const intellectualProperty: DocumentSection = {
  id: "intellectualProperty",
  title: "Intellectual Property",
  content: `
All material and services available on the site, including those provided by its affiliates, subsidiaries, employees, agents, licensors, or other commercial partners, such as software, informational text, software documentation, design elements, layout, photographs, graphics, audio, video, messages, interactive features, and files (collectively referred to as "Materials"), are owned by us or licensed to us by third parties. These materials may also be legally privileged.
`
}
```

Example - markdown with bold + lists (`terms_sections/unacceptableUse.ts`):

```ts
import type { DocumentSection } from "../types";


export const unacceptableUse: DocumentSection = {
      id: "unacceptable-use",
      title: "Unacceptable Use",
      content: `
You shall not, and shall not permit any person using your device or account to:

* Use this platform in a way that causes or could cause damage or restrict the availability or accessibility of the platform.
* Store, copy, transmit, publish, or distribute any computer virus, spyware, Trojan horse, worm, keystroke logger, or other malicious software via this platform.
* Conduct any fraudulent or illegal activities via the platform.

You understand and agree that if fraudulent activity is associated with the operation of your account, we reserve the right to apply restrictions to your account and report the matter to the appropriate law enforcement agencies.
`,
}
```

Example - multi-paragraph introduction (`privacy_sections/introduction.data.ts`):

```ts
import type { DocumentSection } from "../types";

export const introduction: DocumentSection = {
  id: "introduction",
  title: "Introduction",
  content: `
This website, www.vorelpay.ng, is operated by VorelPay Limited (referred to as "we," "our," "us," or "VorelPay").

We are committed to safeguarding all personal information you provide to us. This Privacy Policy ("Policy"), along with our terms and conditions and any other documents referenced within it, outlines how we process the personal data we collect from you or that you provide to us.

By accessing and using our Platform, you agree to the terms and conditions outlined in this Policy. If you do not agree with this Policy, please refrain from accessing our Platform.

When you use this Platform and its services, you may provide us with certain personal information. By using the Platform or its services, you consent to the processing of your information in any country or state where we operate. We reserve the right to use this information to enhance your user experience, facilitate traffic and mailing, and conduct market analytics.

Upon accessing the Platform, specific information about you, such as your internet protocol (IP) address, site navigation, user software, and browsing time, along with other similar data, may be stored on our servers. Information related to your identity, including your name, address, contact details, billing information, and other data stored on this Platform, will only be used for statistical purposes and will not be made available to the general public. However, we are not responsible for the security of this information.
`
}
```

Example - terms pages also use bold-led definition blocks (`terms_sections/definition.data.ts`):

```ts
import type { DocumentSection } from "../types";


export const definitions: DocumentSection = {
  id: "definitions",
  title: "Definitions",
  content: `
**"Account"** is an electronic stored value account on Swita created for use by the customer. Credits, debits, and charges are applied to this account. The account is primarily accessed through your mobile phone and the online systems.

**"ATM"** means automated teller machine.

**"Content"** means all information whether textual, visual, audio or otherwise, appearing on or available through the services.

**"Debit"** means the movement of funds out of an account.

**"Linked bank account"** refers to the bank account that you have linked to your Swita account. This allows you to carry out transactions using funds from your bank account instead of using your Swita account.

**"Merchant"** means a seller of goods and/or services who will accept Swita as payment for these goods and/or services.

**"Mobile Payments"** describes the service or process that allows customers to make and receive a variety of payments using their mobile phone, among other channels. This service is available as part of VorelPay.

**"Mobile phone"** means a GSM or CDMA device which can make and receive telephone calls and send and receive SMS, among other communication options.

**"Registered phone number"** refers to any phone number that has been registered on VorelPay.

**"VorelPay"** refers to the billing services or products offered by VorelPay Technologies Limited, with a central feature being a transactional account(s) that may be used in relation to a wide variety of services.

**"VorelPay Technologies Limited"** refers to a mobile payments platform company registered under the laws of the Federal Republic of Nigeria.

**"Services"** refer to any products and services provided to the customer as part of VorelPay.

**"SMS" or "Short Message Service"** is a standard communication service on GSM phones which is used to exchange short text messages between mobile devices.

**"Tier 1 customer"** refers to a new customer who provides the minimum either in a self sign-up by submitting their names, phone number, email address, and BVN.

**"Tier 2 customer"** refers to a VorelPay user who has submitted his/her phone number, full name, full address, and a copy of a verifiable Government ID card.

**"Tier 3 customer"** refers to a VorelPay user who has provided all required KYC details including home address and utility bill.

**"PIN"** means personal identification number being the secret code you choose for secure use of (and access to) your VorelPay account.

**"Products"** refer to VorelPay products, including electricity bill payments, airtime/data top-up, cable TV payments, and other retail payment services.
`
}
```

## Step 3 - Compose the document in config files

The config file imports each section and orders them. This is the single place to reorder/add/remove sections and update the metadata shown at the top of the document.

`src/components/section/main/legal/terms.config.ts`

```ts
import type { DocumentConfig } from "./types"

import { termsOfUse } from "./terms_sections/termsOfUse.data"
import { definitions } from "./terms_sections/definition.data"
import { eligibility } from "./terms_sections/eligibility.data"
import { charges } from "./terms_sections/charges.data"
import { security } from "./terms_sections/security.data"
import { liability } from "./terms_sections/liability.data"
import { limitations } from "./terms_sections/limitations.data"
import { reviewOfService } from "./terms_sections/reviewOfService.data"
import { notices } from "./terms_sections/notices.data"
import { intellectualProperty } from "./terms_sections/intellectualProperty.data"
import { suspension } from "./terms_sections/suspension.data"
import { unacceptableUse } from "./terms_sections/unacceptableUse"

export const termsConfig: DocumentConfig = {
  title: "Terms of Use",
  lastUpdated: "December 10, 2025",
  readTime: "10 min",
  sections: [
    termsOfUse,
    definitions,
    eligibility,
    charges,
    security,
    liability,
    limitations,
    reviewOfService,
    notices,
    suspension,
    unacceptableUse,
    intellectualProperty,
  ],
}
```

`src/components/section/main/legal/privacy.config.ts`

```ts
import { acceptableUse } from "./privacy_sections/acceptableUse.data"
import { additionalAgreements } from "./privacy_sections/additionalAgreement.data"
import { cookies } from "./privacy_sections/cookies.data"
import { dataUsagePurpose } from "./privacy_sections/dataUsagePurpose.data"
import { disclosureOfInformation } from "./privacy_sections/disclosureOfInfo.data"
import { informationCollect } from "./privacy_sections/informationCollect.data"
import { informationFromOtherSource } from "./privacy_sections/informationFromOtherSource.data"
import { introduction } from "./privacy_sections/introduction.data"
import { linksToThirdPartyContent } from "./privacy_sections/linksToThirdPartyContent.data"
import { prohibitedUse } from "./privacy_sections/prohibitedUse.data"
import { suspensionOfAccess } from "./privacy_sections/suspensionOfAcces.data"
import { transferToThirdParties } from "./privacy_sections/transferToThirdParties.data"
import type { DocumentConfig } from "./types"

export const privacyConfig: DocumentConfig = {
  title: "Privacy Policy",
  lastUpdated: "December 10, 2025",
  readTime: "8 min",
  sections: [
    introduction,
    informationCollect,
    informationFromOtherSource,
    cookies,
    acceptableUse,
    prohibitedUse,
    additionalAgreements,
    dataUsagePurpose,
    disclosureOfInformation,
    suspensionOfAccess,
    transferToThirdParties,
    linksToThirdPartyContent

  ],
}
```

## Step 4 - Markdown renderer

`src/components/section/main/legal/MarkdownRenderer.tsx` renders the markdown with Tailwind-styled elements. Customizing here styles every legal page at once.

```tsx
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => (
          <h2 className="text-[32px] font-bold text-grey-700 mb-[24px] mt-[64px] ">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-xl font-semibold text-grey-700 mt-8 mb-3">
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="text-grey-800 text-[16px] leading-normal mb-[24px] ">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="list-disc ml-6 space-y-2 mb-4">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal ml-6 space-y-2 mb-4">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="text-grey-800">{children}</li>
        ),
        strong: ({ children }) => (
          <strong className="font-bold text-grey-800">{children}</strong>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            className="text-primary hover:text-primary/70 underline"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  )
}
```

Note: `react-markdown` and `remark-gfm` come from `package.json` dependencies so no extra install was needed.

## Step 5 - The reusable layout (`DocumentSection`)

`src/components/section/main/legal/DocumentLayout.tsx` is the heart of the feature. It:

1. Builds a sticky sidebar of section titles (clicking scrolls to the section).
2. Uses `useScrollSpy` to highlight the currently visible section.
3. Renders metadata (`Last Updated`, `readTime`) and each section's markdown.
4. On mobile the sidebar collapses to a static (non-sticky) list above the content.

```tsx
import type { DocumentConfig } from "./types"
import { MarkdownRenderer } from "./MarkdownRenderer"
import { useScrollSpy } from "@/hooks/useScrollSpy"
import VrSectionContainer from "@/components/layouts/VrSectionContainer"
import VrButton from "@/components/ui/VrButton"
import {  Calendar2, Timer2 } from "@/assets/images/icons"
import { VrDivider } from "@/components/ui/VrDivider"
import ScrollToTopButton from "@/components/composite/ScrollToTopButton"

interface Props {
  config: DocumentConfig
}

export function DocumentSection({ config }: Props) {
  const sectionIds = config.sections.map(s => s.id)
  const activeSection = useScrollSpy(sectionIds)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
      <VrSectionContainer className=" bg-bg pt-[96px]! max-md:pt-[10px]! max-md:px-[10px]! " >
      <div className="vr-container flex gap-[32px] relative
      max-lg:gap-[0px]
      max-md:flex-col
      max-md:pt-[32px]
       ">

        {/* Sidebar */}
        <aside className="w-full max-w-[444px] flex flex-col flex-1  bg-secondary rounded-[12px] py-[48px] px-[24px] sticky top-[82px] bottom-[82px] space-y-[24px] smooth-transition max-h-[calc(100vh-102px)] overflow-y-auto vr-scrollbar
        max-lg:px-[14px]
        max-lg:space-y-[10px]
        max-md:static
        max-md:max-w-full
        max-md:px-[10px]
        max-md:overflow-hidden
        max-md:h-full
        ">

          {config.sections.map(section => (
            <VrButton 
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={`w-full h-fit py-[18px] px-[20px] justify-start text-left flex-1 text-[20px] font-normal
                max-lg:text-[16px]
                max-lg:rounded-[8px]
                max-lg:py-[10px]
                max-lg:px-[16px]
                max-md:px-[16px]
                
                ${
                activeSection === section.id
                  ? "bg-emerald-600 text-white"
                  : "bg-transparent border-0 shadow shadow-black/4 dark:shadow-primary/10 text-grey-600! hover:bg-primary/10 hover:text-grey-900! duration-100! "
              }`}
            >
              {section.title}
            </VrButton>
          ))}
        </aside>

        {/* Content */}
        <main className="flex-1 bg-white dark:bg-bg rounded-[12px] py-[64px] px-[32px] smooth-transition max-lg:px-[28px] max-md:px-[20px] ">
          <header  className="mb-[-16px] ">
            <div className="flex gap-[32px] text-md text-grey-700 mb-[24px] 
            [&>span]:gap-[8px] [&>span]:items-center [&>span]:flex max-sm:flex-col 
            max-sm:gap-[14px] 
            max-sm:[&>span]:gap-[14px] 
            max-sm:[&>span>img]:w-[26px] 
            max-sm:[&>span>img]:h-[26px]">
              <span>
                <img src={Calendar2} /> Last Updated: {config.lastUpdated}
              </span>
              <span>
                <img src={Timer2} /> {config.readTime} read
              </span>
            </div>
            <VrDivider />
          </header>

          {config.sections.map(section => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
            >
              <MarkdownRenderer
                content={`## ${section.title}\n\n${section.content}`}
              />
            </section>
          ))}
        </main>
      </div>
      <ScrollToTopButton className="hidden max-md:block " showAfter={3000} />
    </VrSectionContainer>
  )
}
```

## Step 6 - Scroll-spy hook

`src/hooks/useScrollSpy.ts` uses an `IntersectionObserver` so the sidebar highlights whichever section is currently in view.

```ts
import { useEffect, useState } from "react"

export function useScrollSpy(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-25% 0px -60% 0px" }
    )

    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids])

  return activeId
}
```

## Step 7 - Page components

Each page composes a `PageHeader` (animated title) + the `DocumentSection` with its config.

`src/pages/Terms.tsx`

```tsx
import { termsConfig } from "@/components/section/main/legal/terms.config"
import { DocumentSection } from "@/components/section/main/legal/DocumentLayout"
import { PageHeader } from "@/components/section/main/PageHeader"

export default function TermsOfUsePage() {
  return <>
    <PageHeader
      badgeText=""
      badgeClassName="hidden"
      header1="Terms & Services"
      header2="" 
      body="The simplest, fastest way to pay for utilities, fund your wallet, and manage everyday transactions, all in one place." 
      />
    <DocumentSection config={termsConfig} />
  </> 
}
```

`src/pages/Privacy.tsx`

```tsx
import { privacyConfig } from "@/components/section/main/legal/privacy.config"
import { DocumentSection } from "@/components/section/main/legal/DocumentLayout"
import { PageHeader } from "@/components/section/main/PageHeader"

export default function PrivacyPolicyPage() {
  return <>
  <PageHeader
    badgeText=""
    badgeClassName="hidden"
    header1="Privacy Policy" 
    header2="" 
    body="The simplest, fastest way to pay for utilities, fund your wallet, and manage everyday transactions, all in one place." 
    />
  <DocumentSection config={privacyConfig} />
  </> 
}
```

## Step 8 - Register the routes

With TanStack Router's file-based routing you just create files in `src/routes/`. The route tree is auto-generated (the `@tanstack/router-plugin` Vite plugin regenerates `src/routeTree.gen.ts` on dev/build).

`src/routes/terms.tsx`

```tsx
import { createFileRoute } from '@tanstack/react-router'

import Terms from "../pages/Terms";

export const Route = createFileRoute('/terms')({
  component: Terms,
})
```

`src/routes/privacy.tsx`

```tsx
import { createFileRoute } from '@tanstack/react-router'

import Privacy from "../pages/Privacy";

export const Route = createFileRoute('/privacy')({
  component: Privacy,
})
```

## Step 9 - Add navigation links

The pages are reachable from three places: the desktop **Legal** dropdown menu, the **footer**, and the **mobile navbar**.

### Desktop navbar dropdown

`src/components/section/navbar/menu/legal/legalMenuList.ts` - the legal links list:

```ts
import {
  ObjectsHorizontal,
  Shield,
} from "@/assets/images/icons";

export type LegalMenuList = {
  id: string;
  label: string;
  description: string;
  icon: string;
  href: string;
  highlight?: boolean;
};

export const LEGAL_MENU_LIST: LegalMenuList[] = [
  {
    id: "terms",
    label: "Terms & Services",
    description: "Understand the rules that guide howyou use VorelPay and our available features.",
    icon: ObjectsHorizontal,
    href: "/terms",
  },
  {
    id: "policy",
    label: "Privacy Policy",
    description: "See how we collect, protect, and use your information to keep your account secure.",
    icon: Shield,
    href: "/privacy",
  },

];
```

The dropdown component (`LegalMenu.tsx`) and item renderer (`LegalMenuItem.tsx`):

```tsx
// LegalMenu.tsx
import clsx from 'clsx'
import { LegalMenuItem } from './LegalMenuItem'

type MenuLegalProps = {
  open: boolean,
  close: () => void
}

export function MenuLegal({ open, close }: MenuLegalProps) {
  return (
      <div
        className={clsx(
          'absolute  top-[72px] z-50 transition-all duration-200',
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <LegalMenuItem close={close} />
      </div>
  )
}
```

```tsx
// LegalMenuItem.tsx
import { Link } from '@tanstack/react-router'
import clsx from 'clsx'
import { LEGAL_MENU_LIST } from './legalMenuList'
import { VrMenuItemContent } from '../MenuItemContent'

type LegalMenuItemProps = {
  close: () => void
}

export function LegalMenuItem({ close }: LegalMenuItemProps) {
  return (
    <div className="flex flex-col bg-bg border-b border-primary/28 shadow-md w-[398px] rounded-[16px] p-[24px]  gap-[32px] ">
      {LEGAL_MENU_LIST.map((item) => (
        <Link
          key={item.id}
          to={item.href}
          onClick={close} 
          className={clsx(
            ' gap-[12px] transition',
            'hover:bg-secondary py-[8px]',
            item.highlight && ' hover:bg-secondary'
          )}
        >
          <VrMenuItemContent
            icon={item.icon}
            label={item.label}
            description={item.description}
          />
        </Link>
      ))}
    </div>
  )
}
```

The dropdown gets wired into the desktop navbar:

`src/components/section/navbar/navbar.config.ts` (relevant excerpt):

```ts
import { MenuLegal } from "./menu/legal/LegalMenu"

export const navbarItems = [
  // ...
  {
    type: "dropdown",
    label: "Legal",
    Menu: MenuLegal,
  },
] satisfies readonly NavItem[]
```

### Footer

`src/components/section/footer/column/footer.config.ts` (support section):

```ts
export const FOOTER_LINKS: Record<FooterSection, FooterLink[]> = {
  // ...
  support: [
    { label: "Terms & Services", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  // ...
};
```

### Mobile navbar

`src/components/section/navbar/mobile/mobileNavbar.config.ts` (legal items):

```ts
export const mobileNavbarItems: MobileNavItem[] = [
  // ...
  {
    type: "link",
    icon: ObjectsHorizontal,
    label: "Terms of Service",
    to: "/terms",
  },
  {
    type: "link",
    icon: Shield,
    label: "Privacy Policy",
    to: "/privacy",
  },

]
```

## Step 10 - Auto-generated route tree

The router plugin generates `src/routeTree.gen.ts`. You should never edit this manually; it is regenerated from the files in `src/routes/`. Extract of the generated file showing the two legal routes:

```ts
import { Route as TermsRouteImport } from './routes/terms'
import { Route as PrivacyRouteImport } from './routes/privacy'

const TermsRoute = TermsRouteImport.update({
  id: '/terms',
  path: '/terms',
  getParentRoute: () => rootRouteImport,
} as any)
const PrivacyRoute = PrivacyRouteImport.update({
  id: '/privacy',
  path: '/privacy',
  getParentRoute: () => rootRouteImport,
} as any)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/contact': typeof ContactRoute
  '/privacy': typeof PrivacyRoute
  '/terms': typeof TermsRoute
}
```

## How to add a new legal document (e.g. "Cookie Policy")

1. Create `src/routes/<slug>.tsx` (e.g. `cookie-policy.tsx` with `createFileRoute('/cookie-policy')`).
2. Create `src/pages/<CookiePolicy>.tsx` that renders `<PageHeader ... />` + `<DocumentSection config={cookieConfig} />`.
3. Create a folder `src/components/section/main/legal/<doc>_sections/` with one `.data.ts` file per section (each exporting a `DocumentSection`).
4. Create `<doc>.config.ts` composing them into a `DocumentConfig`.
5. Add links in the navbar list, footer config, and/or mobile navbar config.

Everything else (sidebar, scroll-spy, markdown rendering, mobile behavior) is already handled by the reusable engine.

## Running the app

```bash
npm install
npm run dev     # start Vite dev server
npm run build   # type-check (tsc -b) + production build
npm run lint    # eslint
```