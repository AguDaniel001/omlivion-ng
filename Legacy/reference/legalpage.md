---
name: legal-page-builder
description: Build and maintain a professional consolidated Legal page for a company website using Next.js, TypeScript, Tailwind CSS, and MDX. Use this skill when creating, editing, structuring, or reviewing a company's legal information page, including company information, terms, privacy policy, cookies, payments/refunds, intellectual property, and legal contact information.
---

# Legal Page Builder

## Purpose

Create a single, professional `/legal` page that consolidates the company's public legal information into one easy-to-navigate document.

The page should feel like a normal part of the company's website-not like a generic legal-document template.

The implementation must work with:

- Next.js
- TypeScript
- Tailwind CSS
- MDX
- Existing project design system
- Existing typography and spacing tokens
- Existing layout components

Do not introduce a new UI framework unless the project already uses one.

---

# Core Principle

Keep the legal content separate from the presentation layer.

The MDX/document should contain the legal content.

The Next.js components should control:

- Layout
- Navigation
- Typography
- Responsive behavior
- Table of contents
- Section styling
- Metadata
- Accessibility

Do not hard-code large blocks of legal text directly inside React components.

---

# Page Structure

Create:

`/legal`

The page should contain the following sections where applicable:

1. Company Information
2. Terms of Use / Terms & Conditions
3. Privacy Policy
4. Cookies
5. Payments, Refunds & Cancellations
6. Intellectual Property
7. Third-Party Services & Links
8. Legal Contact

Do not create sections for things the company does not actually use.

For example:

- If the website does not use analytics cookies, do not invent an analytics-cookie section.
- If the website does not process payments, do not create an online-payment policy.
- If the company does not have user accounts, do not write account-specific rules.

---

# Company Information

The Company Information section should clearly identify the legal entity.

Possible fields:

- Legal company name
- Brand/trading name
- Company registration number
- Country of registration
- Registered office/business address
- Business email
- Business phone, if applicable
- Website/domain

Never invent these values.

Use placeholders when information has not been provided:

`[LEGAL COMPANY NAME]`

`[RC NUMBER]`

`[BUSINESS ADDRESS]`

`[LEGAL EMAIL]`

The AI must not guess:

- CAC registration numbers
- Tax identification numbers
- Addresses
- Directors
- Shareholders
- Registration dates
- Legal status
- Licences
- Certifications

---

# Terms & Conditions

The Terms section should address website usage rather than attempting to replace a client service agreement.

Recommended subsections:

## Acceptance of Terms

Explain that use of the website constitutes acceptance of the applicable terms.

## Website Use

Explain permitted and prohibited uses.

Include reasonable restrictions against:

- Unauthorized access
- Attempting to disrupt the website
- Malicious activity
- Scraping where prohibited
- Illegal use
- Abuse of forms or communication systems

Do not create unnecessarily aggressive restrictions.

## Intellectual Property

Explain ownership of:

- Website design
- Branding
- Logos
- Written content
- Graphics
- Code
- Other original website materials

Clarify that website access does not transfer ownership.

Client project ownership should generally be governed by the client's separate service agreement.

## Third-Party Links

Explain that external links may lead to third-party websites that the company does not control.

## Website Availability

Do not promise uninterrupted availability.

Use reasonable language explaining that the company may modify, suspend, update, or discontinue parts of the website.

## Disclaimer

Do not make exaggerated legal disclaimers.

Avoid:

"Everything on this website is provided without any responsibility whatsoever."

Instead, use proportionate language appropriate to the website.

## Limitation of Liability

Use reasonable language and explicitly acknowledge that limitations are subject to applicable law.

Never claim that the company excludes liabilities that cannot legally be excluded.

## Changes

Explain that the company may update the Legal page and applicable terms.

Include an effective/last-updated date.

---

# Privacy Policy

The Privacy section must accurately reflect what the website actually collects.

Before generating this section, inspect the project for:

- Contact forms
- Newsletter forms
- Analytics
- Cookies
- Authentication
- CRM integrations
- Email providers
- Payment processors
- Chat widgets
- Tracking scripts
- Third-party embeds
- Server-side logging

Do not assume that a service is being used merely because it is common.

Cover, where applicable:

## Information We Collect

Examples:

- Name
- Email address
- Phone number
- Company name
- Message/project information
- Technical information
- IP address
- Browser/device information
- Cookies

Only include categories actually collected or reasonably generated by the website.

## How We Use Information

Possible purposes:

- Responding to enquiries
- Providing requested services
- Communicating with users
- Improving the website
- Security
- Analytics
- Legal compliance
- Marketing where applicable

## Sharing Information

Identify relevant third-party processors/services when known.

Do not invent providers.

## Data Retention

Explain retention practices or the criteria used to determine retention.

Do not promise immediate deletion if legal, accounting, security, or contractual obligations may require retention.

## User Rights

Where applicable, explain rights such as:

- Access
- Correction
- Deletion
- Withdrawal of consent
- Objection
- Restriction
- Data portability

The exact rights should be written according to the laws that actually apply.

## Security

State that reasonable technical and organizational measures are used to protect information.

Never promise:

"Your data is 100% secure."

## Contact

Provide the appropriate privacy/legal contact.

---

# Cookies

Only include this section if the website uses cookies or similar technologies.

Classify cookies where appropriate:

- Necessary
- Preference
- Analytics
- Marketing

Explain:

- What they do
- Why they are used
- Third-party providers, if applicable
- How users can manage them

Do not claim that a website uses cookies that are not present.

Inspect the application where possible.

---

# Payments, Refunds & Cancellations

Only include this section if the website accepts payments or the company wants to publicly communicate payment/refund rules.

Cover where applicable:

- Deposits
- Payment timing
- Cancellation
- Refund eligibility
- Non-refundable fees
- Client delays
- Scope changes
- Failed payments

Do not present this website policy as a replacement for a client service agreement.

Actual client contracts should contain detailed commercial terms.

---

# Intellectual Property

If this is included as its own section, explain:

- Company ownership of its website materials
- Restrictions on reproduction
- Use of trademarks and logos
- Client work where relevant
- Third-party assets

Do not claim ownership over assets that belong to clients or third parties.

---

# Legal Contact

End the document with a simple legal/contact section.

Example:

Legal enquiries:

`[LEGAL EMAIL]`

Company:

`[LEGAL COMPANY NAME]`

Country:

`Nigeria`

Do not expose private personal information unnecessarily.

---

# MDX Architecture

Prefer a structure similar to:

```text
app/
  legal/
    page.tsx
    legal.mdx

components/
  legal/
    LegalLayout.tsx
    LegalTableOfContents.tsx
    LegalSection.tsx

content/
  legal/
    legal.mdx