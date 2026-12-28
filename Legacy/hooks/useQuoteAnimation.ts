"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { revealBackground } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface QuoteAnimationRefs {
  section: React.RefObject<HTMLDivElement | null>;
  bgFill: React.RefObject<HTMLDivElement | null>;
}

/**
 * Hook to handle Quote Section animations.
 */
export function useQuoteAnimation(refs: QuoteAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

    const ctx = gsap.context(() => {
      if (refs.bgFill.current && refs.section.current) {
        if (isScrollRevealEnabled) {
          revealBackground(refs.bgFill.current, refs.section.current);
        } else {
          gsap.set(refs.bgFill.current, { scaleX: 1 });
        }
      }
    }, refs.section);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnabled]); // Re-run if settings change; refs are stable
}
