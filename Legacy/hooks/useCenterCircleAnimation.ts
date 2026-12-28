"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { applyCenterCircleScale } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface CenterCircleAnimationRefs {
  circle: React.RefObject<HTMLDivElement | null>;
  container: React.RefObject<HTMLElement | null>;
}

/**
 * Hook to handle Center Circle scaling animation on scroll.
 */
export function useCenterCircleAnimation(refs: CenterCircleAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

    const ctx = gsap.context(() => {
      if (isScrollRevealEnabled && refs.circle.current && refs.container.current) {
        applyCenterCircleScale(refs.circle.current, refs.container.current);
      } else if (refs.circle.current) {
        // If disabled, ensure it's hidden or set to a static state
        gsap.set(refs.circle.current, { opacity: 0 });
      }
    }, refs.container);

    return () => ctx.revert();
  }, [refs.circle, refs.container, isEnabled]);
}
