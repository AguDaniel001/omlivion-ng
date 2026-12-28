"use client";

import React, { useLayoutEffect, useRef, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useThemeDetection } from "@/lib/gsap/gsapTheme";
import DaText from "@/components/ui/typography/DaText";
import gsap from 'gsap';

import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

const PageIndicator: React.FC = () => {
  const pathname = usePathname() || '';
  const isLight = useThemeDetection();
  const lineRef = useRef<HTMLDivElement>(null);
  const { isEnabled } = useAnimationSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getLabel = (path: string | null) => {
    if (!path || path === '/') return '';
    
    // 1. Specific top-level pages
    if (path.startsWith('/contact')) return "LET'S TALK";
    if (path.startsWith('/about')) return "WHO WE ARE";
    if (path.startsWith('/work')) return "CASE STUDIES";
    
    // 2. Blog logic: /blog (list) vs /blog/[slug] (detail)
    if (path === '/blog') return "INSIGHTS";
    if (path.startsWith('/blog/')) return "INSIGHT";
    
    // 3. Service logic: /services (list) vs /[slug] (detail)
    if (path === '/services') return "WHAT WE DO";
    
    // If it's a single part path (/[slug]) and hasn't matched above, 
    // it's a service detail page
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 1) return "WHAT WE DO";

    return '';
  };

  const label = getLabel(pathname);

  // Theme logic matching Navbar: 
  // isLight is true when over a light section -> needs dark elements
  const colorClass = isLight ? "text-dark" : "text-white";
  const lineClass = isLight ? "bg-dark" : "bg-white";

  useLayoutEffect(() => {
    if (!mounted || !isEnabled(AnimationCategory.UI_ELEMENTS)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      tl.set(lineRef.current, { top: 0, bottom: "100%" })
        .to(lineRef.current, { 
          bottom: "0%", 
          duration: 1.5, 
          ease: "power2.inOut" 
        })
        .to({}, { duration: 5 }) // Stay for 5 seconds
        .to(lineRef.current, { 
          top: "100%", 
          duration: 1, 
          ease: "power2.inOut" 
        })
        .set(lineRef.current, { top: 0, bottom: "100%" });
    });
    return () => ctx.revert();
  }, [mounted, isEnabled, pathname]);

  if (!mounted) return null;

  return (
    <div className="flex flex-col justify-end w-[25px] lg:w-[30px] h-full py-10 2xl:py-20 md:py-16 lg:py-8 select-none pointer-events-none ">
      <div className="flex flex-col h-full justify-between max-h-[350px]  2xl:max-h-[440px]">
        <div className="flex flex-col items-center">
          {label && (
            <DaText
              variant="overline"
              color="inherit"
              className={`writing-mode-vertical !text-[11px] md:!text-[12px] transition-all duration-500 ease-in-out ${colorClass}`}
              style={{ writingMode: 'vertical-rl' }}
            >
              {label}
            </DaText>
          )}
        </div>

        <div className="flex flex-col items-center gap-4 lg:gap-6">
          <div className="relative w-[1px] h-12 lg:h-16 overflow-hidden bg-transparent">
            <div 
              ref={lineRef}
              className={`absolute left-0 w-full transition-colors duration-500 ease-in-out ${lineClass}`}
            />
          </div>
          <DaText
            variant="overline"
            color="inherit"
            tracking='widest'
            weight='semibold'
            className={`writing-mode-vertical !text-[11px] md:!text-[12px] transition-all duration-500 ease-in-out ${colorClass}`}
            style={{ writingMode: 'vertical-rl' }}
          >
            SCROLL
          </DaText>
        </div>
      </div>
    </div>
  );
};

export default PageIndicator;
