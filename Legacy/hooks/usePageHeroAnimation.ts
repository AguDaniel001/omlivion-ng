"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

/**
 * Simplified animation hook for sub-page hero sections.
 * Optimized for light theme and refined layout.
 */

export interface PageHeroAnimationRefs {
  section: React.RefObject<HTMLDivElement | null>;
  overline: React.RefObject<HTMLDivElement | null>;
  headline: React.RefObject<HTMLDivElement | null>;
  description?: React.RefObject<HTMLDivElement | null>;
  cta?: React.RefObject<HTMLDivElement | null>;
  spark?: React.RefObject<SVGElement | null>;
  circle: React.RefObject<SVGCircleElement | null>;
}

export function usePageHeroAnimation(refs: PageHeroAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isEntranceEnabled = isEnabled(AnimationCategory.ENTRANCE);
    const isParallaxEnabled = isEnabled(AnimationCategory.PARALLAX);

    // Register ScrollTrigger if not already registered
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const words = refs.headline.current?.querySelectorAll(".word-inner");
      const sparkPoints = refs.spark?.current?.querySelectorAll(".spark-point");
      const secondaryElements = [];
      const descEl = refs.description?.current;
      const ctaEl = refs.cta?.current;
      if (descEl) secondaryElements.push(descEl);
      if (ctaEl) secondaryElements.push(ctaEl);

      if (!isEntranceEnabled) {
        if (refs.overline.current) gsap.set(refs.overline.current, { y: 0, opacity: 1 });
        if (words) gsap.set(words, { y: "0%" });
        if (secondaryElements.length > 0) gsap.set(secondaryElements, { y: 0, opacity: 1 });
        if (sparkPoints) gsap.set(sparkPoints, { scale: 1, opacity: 0.4 });
        if (refs.circle.current) gsap.set(refs.circle.current, { strokeDashoffset: 0 });
      } else {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // 1. Initial states for decorative elements
        if (refs.circle.current) {
          const radius = refs.circle.current.r.baseVal.value;
          const circumference = 2 * Math.PI * radius;
          gsap.set(refs.circle.current, {
            strokeDasharray: circumference,
            strokeDashoffset: circumference,
            rotation: -90,
            transformOrigin: "50% 50%"
          });
        }

        // 2. Reveal Spark
        if (sparkPoints && sparkPoints.length > 0) {
          tl.fromTo(sparkPoints,
            { scale: 0, opacity: 0 },
            { 
              scale: 1, 
              opacity: 0.4, 
              duration: 0.4, 
              stagger: { each: 0.04, from: "random" },
              ease: "back.out(2)" 
            }
          );
        }

        // 3. Text Entrance (Overline then Headline)
        tl.fromTo(refs.overline.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.2"
        );

        if (words) {
          tl.fromTo(words,
            { y: "110%" },
            { y: "0%", duration: 1, stagger: 0.08, ease: "power4.out" },
            "-=0.7"
          );
        }

        // 4. Description and CTA Entrance (if present)
        if (secondaryElements.length > 0) {
          tl.fromTo(secondaryElements,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
            "-=0.6"
          );
        }

        // 5. Circle Draw Animation
        if (refs.circle.current) {
          tl.to(refs.circle.current, {
            strokeDashoffset: 0,
            duration: 2.5,
            ease: "power2.inOut",
          }, "-=1.2");
        }
      }

      // 6. Subtle Scroll Parallax for Spark
      const sparkEl = refs.spark?.current;
      if (isParallaxEnabled && sparkEl && refs.section.current) {
        gsap.to(sparkEl, {
          y: 80,
          ease: "none",
          scrollTrigger: {
            trigger: refs.section.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          }
        });
      }

    }, refs.section);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnabled]);
}
