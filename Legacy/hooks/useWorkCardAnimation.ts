"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { revealFromUnder, applyCardHoverEffect, applyScrollParallax } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface WorkCardAnimationRefs {
  parallax: React.RefObject<HTMLDivElement | null>;
  container: React.RefObject<HTMLDivElement | null>;
  hoverTrigger?: React.RefObject<HTMLDivElement | null>;
  skew: React.RefObject<HTMLDivElement | null>;
  image: React.RefObject<HTMLDivElement | null>;
  title: React.RefObject<HTMLDivElement | null>;
  subtitle: React.RefObject<HTMLDivElement | null>;
}

interface WorkCardAnimationOptions {
  index: number;
  parallax: boolean;
}

export function useWorkCardAnimation(
  refs: WorkCardAnimationRefs, 
  options: WorkCardAnimationOptions
) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);
    const isInteractiveEnabled = isEnabled(AnimationCategory.INTERACTIVE);
    const isParallaxEnabled = isEnabled(AnimationCategory.PARALLAX);

    const ctx = gsap.context(() => {
      const delay = (options.index % 2) * 0.2;

      if (refs.skew.current && refs.image.current) {
        if (isScrollRevealEnabled) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: refs.container.current,
              start: "top 95%",
              toggleActions: "play none none none",
            }
          });

          tl.fromTo(refs.skew.current, 
            { yPercent: 100 },
            { 
              yPercent: 0,
              duration: 2,
              delay: delay,
              ease: "power3.out",
            }
          );

          tl.fromTo(refs.image.current,
            { yPercent: -100, scale: 1.2 },
            { 
              yPercent: 0,
              scale: 1,
              duration: 2,
              ease: "power3.out",
            },
            "<"
          );
        } else {
          gsap.set(refs.skew.current, { yPercent: 0 });
          gsap.set(refs.image.current, { yPercent: 0, scale: 1 });
        }
      }

      if (refs.title.current && refs.subtitle.current && refs.container.current) {
        if (isScrollRevealEnabled) {
          revealFromUnder([refs.title.current, refs.subtitle.current], refs.container.current, {
            delay: delay + 0.4
          });
        } else {
          gsap.set([refs.title.current, refs.subtitle.current], { y: 0, opacity: 1 });
        }
      }

      const hoverTrigger = refs.hoverTrigger?.current ?? refs.container.current;
      if (isInteractiveEnabled && hoverTrigger && refs.skew.current && refs.image.current) {
        applyCardHoverEffect(hoverTrigger, refs.skew.current, refs.image.current);
      }

      if (isParallaxEnabled && options.parallax && refs.parallax.current) {
        applyScrollParallax(refs.parallax.current, refs.parallax.current);
      }
    });

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.parallax, options.index, isEnabled]);
}
