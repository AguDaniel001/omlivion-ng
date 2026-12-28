"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";
import "@/lib/gsap/animations";

interface ImageRevealEntry {
  clip: React.RefObject<HTMLDivElement | null>;
  image: React.RefObject<HTMLDivElement | null>;
}

export function useImageRevealAnimation(entries: ImageRevealEntry[], scrollTriggerStart?: string) {
  const { isEnabled } = useAnimationSettings();
  const entriesRef = useRef(entries);
  entriesRef.current = entries;

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

    const ctx = gsap.context(() => {
      entriesRef.current.forEach(({ clip, image }) => {
        if (!clip.current || !image.current) return;

        if (isScrollRevealEnabled) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: clip.current,
              start: scrollTriggerStart ?? "top 180%",
              toggleActions: "play none none none",
            }
          });

          tl.fromTo(clip.current,
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 1.8,
              ease: "power3.out",
            }
          );

          tl.fromTo(image.current,
            { yPercent: -100, scale: 1.1, opacity: 0 },
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              duration: 1.8,
              ease: "power3.out",
            },
            "<"
          );
        } else {
          gsap.set(clip.current, { yPercent: 0 });
          gsap.set(image.current, { yPercent: 0, scale: 1, opacity: 1 });
        }
      });
    });

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isEnabled]);
}
