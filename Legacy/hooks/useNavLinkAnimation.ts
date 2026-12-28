"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface NavLinkAnimationRefs {
  link: React.RefObject<HTMLElement | null>;
  text: React.RefObject<HTMLElement | null>;
}

export interface NavLinkAnimationOptions {
  fillDuration?: number;
  slideDuration?: number;
}

/**
 * Hook to handle individual NavLink hover animations.
 * Maintains a persistent context to prevent "reset jumps" during state changes.
 */
export function useNavLinkAnimation(
  refs: NavLinkAnimationRefs, 
  isHovered: boolean, 
  isDimmed: boolean,
  options?: NavLinkAnimationOptions
) {
  const ctx = useRef<gsap.Context | null>(null);
  const { isEnabled } = useAnimationSettings();

  // 1. Initialize context once for the life of the component
  useLayoutEffect(() => {
    ctx.current = gsap.context(() => {}, refs.link);
    return () => ctx.current?.revert();
  }, [refs.link]);

  // 2. Run animations within that context without reverting on every state change
  useLayoutEffect(() => {
    const isHoverEnabled = isEnabled(AnimationCategory.NAV_LINK_HOVER);
    const isMobileView = typeof window !== 'undefined' && window.matchMedia("(max-width: 767px)").matches;
    const shouldAnimateWipe = isHoverEnabled && !isMobileView;
    const slideDuration = typeof options?.slideDuration === 'number'
      ? options.slideDuration
      : (isHoverEnabled ? 0.7 : 0.7);
    const fillDuration = typeof options?.fillDuration === 'number'
      ? options.fillDuration
      : (shouldAnimateWipe ? 0.1 : 0);

    ctx.current?.add(() => {
      // Movement Animation
      gsap.to(refs.link.current, {
        x: isHovered ? 30 : 0,
        duration: slideDuration,
        ease: "power3.easeInOut",
        overwrite: "auto" // Smoothly kills previous conflicting tweens
      });

      // Internal Color Wipe Animation
      if (shouldAnimateWipe) {
        gsap.to(refs.text.current, {
          "--wipe-pos": isDimmed ? "100%" : "0%",
          duration: fillDuration,
          ease: "power1.easeInOut",
          overwrite: "auto"
        });
      } else {
        gsap.set(refs.text.current, {
          "--wipe-pos": "0%",
          overwrite: "auto"
        });
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, isDimmed, isEnabled, options?.fillDuration, options?.slideDuration]);
}
