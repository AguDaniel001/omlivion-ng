"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { revealWords } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface ServiceListAnimationRefs {
  container: React.RefObject<HTMLDivElement | null>;
  header: React.RefObject<HTMLDivElement | null>;
  title: React.RefObject<HTMLDivElement | null>;
}

/**
 * Hook to handle Service List Section level animations (Header reveal, etc.)
 */
export function useServiceListAnimation(refs: ServiceListAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

    const ctx = gsap.context(() => {
      const words = refs.title.current?.querySelectorAll(".word-inner");
      
      if (!isScrollRevealEnabled) {
        if (words) gsap.set(words, { y: "0%" });
        return;
      }

      // Reveal header words when section comes into view
      if (words && words.length > 0) {
        revealWords(words, refs.header.current!);
      }
    }, refs.container);

    return () => ctx.revert();
  }, [refs.container, refs.header, refs.title, isEnabled]);
}
