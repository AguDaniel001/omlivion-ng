"use client";

import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils/utils";
import { getRegistryLink } from "@/content/registry/links";

interface DaLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The destination URL. Ignored if registryKey is provided. */
  href?: string;
  /** A dot-notated path to a link in the registry (e.g., "emails.hello"). */
  registryKey?: string;
  /** The link text. Defaults to the text in the registry if registryKey is used. */
  children?: React.ReactNode;
  /** Additional Tailwind classes. */
  className?: string;
  /** If true, the default brand styling is not applied. */
  unstyled?: boolean;
}

/**
 * A styled link component that integrates with the central link registry.
 * It handles internal routing, external links, emails, and phone calls.
 * Includes an animated underline effect by default for styled links.
 */
export default function DaLink({ 
  href: propsHref, 
  registryKey, 
  children, 
  className, 
  unstyled = false,
  ...props 
}: DaLinkProps) {
  const underlineRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  let href = propsHref;
  let content = children;

  if (registryKey) {
    const registryLink = getRegistryLink(registryKey);
    if (registryLink) {
      href = registryLink.href;
      content = content || registryLink.text;
    }
  }

  const isEmail = href?.startsWith('mailto:');
  const isPhone = href?.startsWith('tel:');
  const isProtected = isEmail || isPhone;

  const animateUnderline = useCallback(async () => {
    if (unstyled || !underlineRef.current) return;

    const gsap = (await import("gsap")).default;
    const underline = underlineRef.current;
    gsap.killTweensOf(underline);
    const tl = gsap.timeline({ overwrite: true });

    tl.set(underline, { transformOrigin: "right center" })
      .to(underline, {
        scaleX: 0,
        duration: 0.3,
        ease: "power2.in",
      })
      .set(underline, { transformOrigin: "left center" })
      .to(underline, {
        scaleX: 1,
        duration: 0.5,
        ease: "power2.out",
      });
  }, [unstyled]);

  // Obfuscation logic: if it's an email/phone and not mounted, 
  // show a placeholder or slightly modified text to hide from scrapers.
  let displayContent = content;
  if (isProtected && !mounted && typeof content === 'string') {
    if (isEmail) {
      displayContent = content.replace('@', ' [at] ').replace(/\./g, ' [dot] ');
    } else if (isPhone) {
      // Show first 6 chars and then ellipsis for phone numbers
      displayContent = content.slice(0, 6) + '...';
    }
  }

  const displayHref = (isProtected && !mounted)
    ? "#" 
    : href;

  const finalContent = unstyled ? displayContent : (
    <div className="flex flex-col items-start">
      <span>{displayContent}</span>
      <div 
        ref={underlineRef}
        className="w-full h-[1px] bg-current mt-[-6]"
        style={{ transformOrigin: "left center", transform: "scaleX(1)" }}
      />
    </div>
  );

  if (!href) {
    return <span className={cn(!unstyled && "text-text-brand", className)}>{finalContent}</span>;
  }

  const isExternal = href.startsWith('http');
  
  const baseStyles = unstyled 
    ? "transition-colors cursor-pointer w-fit" 
    : "text-text-brand transition-colors flex flex-col items-start font-semibold text-[17px] font-neueplak cursor-pointer w-fit";

  const eventHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>) => {
      animateUnderline();
      props.onMouseEnter?.(e);
    }
  };

  if (isExternal) {
    return (
      <a 
        href={href} 
        className={cn(baseStyles, className)} 
        target="_blank" 
        rel="noopener noreferrer"
        {...props}
        {...eventHandlers}
      >
        {finalContent}
      </a>
    );
  }

  if (isProtected) {
    return (
      <a 
        href={displayHref} 
        className={cn(baseStyles, className)} 
        {...props}
        {...eventHandlers}
      >
        {finalContent}
      </a>
    );
  }

  return (
    <Link 
      href={href} 
      className={cn(baseStyles, className)} 
      {...props} 
      {...eventHandlers}
    >
      {finalContent}
    </Link>
  );
}
