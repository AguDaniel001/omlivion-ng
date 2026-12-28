import type { MDXComponents } from 'mdx/types';
import DaText from '@/components/ui/typography/DaText';
import DaLink from '@/components/ui/links/DaLink';

export const mdxComponents: MDXComponents = {
  h2: ({ children }) => (
    <DaText
      tag="h2"
      size="3xl2"
      font="neueplak"
      weight="semibold"
      className="
        mt-[clamp(2.5rem,5vw,4rem)]
        mb-[clamp(1.25rem,2.5vw,1.75rem)]
        max-w-[30ch]
      "
    >
      {children}
    </DaText>
  ),

  h3: ({ children }) => (
    <DaText
      tag="h3"
      size="2xl"
      font="neueplak"
      weight="semibold"
      className="
        mt-[clamp(2rem,4vw,3rem)]
        mb-[clamp(1rem,2vw,1.5rem)]
        max-w-[35ch]
      "
    >
      {children}
    </DaText>
  ),

  h4: ({ children }) => (
    <DaText
      tag="h4"
      size="xl"
      font="neueplak"
      weight="semibold"
      className="
        mt-[clamp(1.75rem,3vw,2.5rem)]
        mb-[clamp(0.75rem,1.5vw,1.25rem)]
      "
    >
      {children}
    </DaText>
  ),

  p: ({ children }) => (
    <DaText
      variant="bodyMd"
      leading="loose"
      className="
        mb-[clamp(1.25rem,2.5vw,1.75rem)]
        max-w-[70ch]
      "
    >
      {children}
    </DaText>
  ),

  ul: ({ children }) => (
    <ul
      className="
        mb-[clamp(1.5rem,3vw,2rem)]
        ml-[1.25rem]
        list-disc
        space-y-[0.5rem]
      "
    >
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol
      className="
        mb-[clamp(1.5rem,3vw,2rem)]
        ml-[1.25rem]
        list-decimal
        space-y-[0.5rem]
      "
    >
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="pl-1">
      <DaText
        tag="span"
        variant="bodyMd"
        leading="loose"
        
      >
        {children}
      </DaText>
    </li>
  ),

  strong: ({ children }) => (
    <strong className="font-semibold">
      {children}
    </strong>
  ),

  a: ({ href, children }) => (
    <DaLink
      href={href}
      className="
        text-primary
        transition-opacity
        hover:opacity-70
      "
      unstyled
    >
      {children}
    </DaLink>
  ),

  hr: () => (
    <hr
      className="
        my-[clamp(2rem,4vw,3.5rem)]
        border-0
        border-t
        border-text-muted/20
      "
    />
  ),
};