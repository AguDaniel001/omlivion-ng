"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

export interface NavLinkAnimationRefs {
  link: React.RefObject<HTMLElement | null>;
  text: React.RefObject<HTMLElement | null>;
}

export interface NavLinkAnimationOptions {
  fillDuration?: number;
  slideDuration?: number;
}

/**
 * Port of Legacy/hooks/useNavLinkAnimation.ts.
 * Hovering slides a link right; hovering another link dims this one by wiping
 * its gradient text fill across (desktop only).
 *
 * Uses a persistent GSAP context (like the legacy hook) so hover state changes
 * tween from the current values instead of snapping back on cleanup.
 */
export function useNavLinkAnimation(
  refs: NavLinkAnimationRefs,
  isHovered: boolean,
  isDimmed: boolean,
  options?: NavLinkAnimationOptions,
) {
  const ctxRef = useRef<gsap.Context | null>(null);
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    ctxRef.current = gsap.context(() => {}, refs.link);
    return () => ctxRef.current?.revert();
  }, [refs.link]);

  useLayoutEffect(() => {
    const isHoverEnabled = isEnabled("navLinkHover");
    const isMobileView =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches;
    const shouldAnimateWipe = isHoverEnabled && !isMobileView;
    const slideDuration =
      typeof options?.slideDuration === "number"
        ? options.slideDuration
        : 0.7;
    const fillDuration =
      typeof options?.fillDuration === "number"
        ? options.fillDuration
        : shouldAnimateWipe
          ? 0.1
          : 0;

    ctxRef.current?.add(() => {
      gsap.to(refs.link.current, {
        x: isHovered ? 30 : 0,
        duration: slideDuration,
        ease: "power3.easeInOut",
        overwrite: "auto",
      });

      if (shouldAnimateWipe) {
        gsap.to(refs.text.current, {
          "--wipe-pos": isDimmed ? "100%" : "0%",
          duration: fillDuration,
          ease: "power1.easeInOut",
          overwrite: "auto",
        });
      } else {
        gsap.set(refs.text.current, {
          "--wipe-pos": "0%",
          overwrite: "auto",
        });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isHovered,
    isDimmed,
    isEnabled,
    options?.fillDuration,
    options?.slideDuration,
  ]);
}
