"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { revealWords } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

gsap.registerPlugin(ScrollTrigger);

export interface BrandSectionAnimationRefs {
  container: React.RefObject<HTMLDivElement | null>;
  header: React.RefObject<HTMLDivElement | null>;
  title: React.RefObject<HTMLDivElement | null>;
  logos: React.RefObject<HTMLDivElement | null>;
}

/**
 * Hook to handle Brand Section level animations
 */
export function useBrandSectionAnimation(refs: BrandSectionAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

    const ctx = gsap.context(() => {
      const words = refs.title.current?.querySelectorAll(".word-inner");
      const logoItems = refs.logos.current?.querySelectorAll(".logo-item");

      if (!isScrollRevealEnabled) {
        if (words) gsap.set(words, { y: "0%" });
        if (logoItems) gsap.set(logoItems, { opacity: 1, y: 0 });
        return;
      }

      // Reveal header words
      if (words && words.length > 0) {
        revealWords(words, refs.header.current!);
      }

      // Reveal logos in rows together as they enter the viewport
      if (logoItems && logoItems.length > 0) {
        // Set initial state
        gsap.set(logoItems, { opacity: 0, y: 40 });

        // Use ScrollTrigger.batch to group items that enter together (rows)
        ScrollTrigger.batch(logoItems, {
          onEnter: (batch) => gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0, // No stagger, so they appear at the same time
            overwrite: true,
          }),
          start: "top 85%",
        });
      }
    }, refs.container);

    return () => ctx.revert();
  }, [refs.container, refs.header, refs.title, refs.logos, isEnabled]);
}
