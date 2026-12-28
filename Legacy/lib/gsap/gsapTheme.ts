"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export function useThemeDetection() {
  const [isLight, setIsLight] = useState(false);
  const pathname = usePathname() || '';

  useEffect(() => {
    let ctx: gsap.Context | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let scrollHandler: (() => void) | undefined;

    async function init() {
      const gsapModule = await import("gsap");
      const ScrollTriggerModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      const ScrollTrigger = ScrollTriggerModule.default || ScrollTriggerModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        ScrollTrigger.refresh();

        const getSections = () => gsap.utils.toArray('[data-theme]') as Element[];

        const updateTheme = () => {
          const scrollPos = window.scrollY + 112;
          let currentTheme = 'dark';
          getSections().forEach((section: Element) => {
            const top = section.getBoundingClientRect().top + window.scrollY;
            const bottom = section.getBoundingClientRect().bottom + window.scrollY;
            if (scrollPos >= top && scrollPos < bottom) {
              currentTheme = section.getAttribute('data-theme') || 'dark';
            }
          });
          setIsLight(currentTheme === 'light');
        };

        timeoutId = setTimeout(updateTheme, 100);

        getSections().forEach((section: Element) => {
          const theme = section.getAttribute('data-theme');
          ScrollTrigger.create({
            trigger: section,
            start: "top 112px",
            end: "bottom 112px",
            onEnter: () => setIsLight(theme === 'light'),
            onEnterBack: () => setIsLight(theme === 'light'),
          });
        });

        scrollHandler = updateTheme;
        window.addEventListener('scroll', updateTheme);
      });
    }

    init();

    return () => {
      if (ctx) ctx.revert();
      clearTimeout(timeoutId);
      if (scrollHandler) window.removeEventListener('scroll', scrollHandler);
    };
  }, [pathname]);

  return isLight;
}
