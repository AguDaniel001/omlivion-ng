"use client";

import { useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Port of Legacy/lib/gsap/gsapTheme.ts.
 * Watches the `data-theme` sections and reports whether the section currently
 * sitting under the header (roughly 112px from the top) is light.
 */
export function useThemeDetection() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let scrollHandler: (() => void) | undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();

      const getSections = () =>
        gsap.utils.toArray<Element>("[data-theme]");

      const updateTheme = () => {
        const scrollPos = window.scrollY + 112;
        let currentTheme = "dark";

        getSections().forEach((section) => {
          const rect = section.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = rect.bottom + window.scrollY;
          if (scrollPos >= top && scrollPos < bottom) {
            currentTheme = section.getAttribute("data-theme") || "dark";
          }
        });

        setIsLight(currentTheme === "light");
      };

      timeoutId = setTimeout(updateTheme, 100);

      getSections().forEach((section) => {
        const theme = section.getAttribute("data-theme");
        ScrollTrigger.create({
          trigger: section,
          start: "top 112px",
          end: "bottom 112px",
          onEnter: () => setIsLight(theme === "light"),
          onEnterBack: () => setIsLight(theme === "light"),
        });
      });

      scrollHandler = updateTheme;
      window.addEventListener("scroll", updateTheme, { passive: true });
    });

    return () => {
      ctx?.revert();
      clearTimeout(timeoutId);
      if (scrollHandler) window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return isLight;
}
