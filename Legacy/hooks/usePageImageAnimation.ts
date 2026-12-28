"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface PageImageAnimationRefs {
  container: React.RefObject<HTMLDivElement | null>;
  mask: React.RefObject<HTMLDivElement | null>;
  image: React.RefObject<HTMLImageElement | null>;
}

export function usePageImageAnimation(refs: PageImageAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    if (!isEnabled(AnimationCategory.PARALLAX)) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (!refs.container.current || !refs.mask.current || !refs.image.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: refs.container.current,
          start: "top bottom",
          end: "top",
          scrub: true,
        },
      });

      tl.fromTo(
        refs.mask.current,
        {
          "--mask-percent": -3,
        } as Record<string, unknown>,
        {
          "--mask-percent": 14,
          ease: "none",
        },
        0
      );

      tl.fromTo(
        refs.image.current,
        {
          y: "0%",
        },
        {
          y: "-10%",
          ease: "none",
        },
        0
      );
    }, refs.container);

    return () => mm.revert();
  }, [refs.container, refs.mask, refs.image, isEnabled]);
}
