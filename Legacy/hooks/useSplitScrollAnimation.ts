"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { revealWords, applyScrollParallax } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

gsap.registerPlugin(ScrollTrigger);

export interface SplitScrollAnimationRefs {
  container: React.RefObject<HTMLDivElement | null>;
  header: React.RefObject<HTMLDivElement | null>;
  title: React.RefObject<HTMLDivElement | null>;
  spark: React.RefObject<HTMLDivElement | null>;
  sparkSpeed?: number;
}

/**
 * Hook to handle Split Scroll Section level animations
 */
export function useSplitScrollAnimation(refs: SplitScrollAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);
    const isParallaxEnabled = isEnabled(AnimationCategory.PARALLAX);

    const ctx = gsap.context(() => {
      const words = refs.title.current?.querySelectorAll(".word-inner");

      if (!isScrollRevealEnabled) {
        if (words) gsap.set(words, { y: "0%" });
        if (refs.header.current) gsap.set(refs.header.current, { opacity: 1, y: 0 });
      } else {
        // Reveal header words
        if (words && words.length > 0) {
          revealWords(words, refs.header.current!);
        }

        // Header "disappear reverse" at the bottom of the section
        if (refs.header.current && refs.container.current) {
          gsap.to(refs.header.current, {
            opacity: 0,
            y: -50,
            ease: "power2.in",
            scrollTrigger: {
              trigger: refs.container.current,
              start: "bottom 40%", 
              end: "bottom top",    
              scrub: true,
            }
          });
        }
      }

      // Parallel scroll (parallax) for the spark with adjustable speed
      if (isParallaxEnabled && refs.spark.current && refs.container.current) {
        applyScrollParallax(refs.spark.current, refs.container.current, refs.sparkSpeed ?? 150);
      }

    }, refs.container);

    return () => ctx.revert();
  }, [refs.container, refs.header, refs.title, refs.spark, refs.sparkSpeed, isEnabled]);
}
