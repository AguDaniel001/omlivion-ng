"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { revealFromUnder } from "@/lib/gsap/animations";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export interface WorkSectionAnimationRefs {
  container: React.RefObject<HTMLDivElement | null>;
  header: React.RefObject<HTMLDivElement | null>;
  title: React.RefObject<HTMLDivElement | null>;
  body: React.RefObject<HTMLDivElement | null>;
}

export function useWorkSectionAnimation(refs: WorkSectionAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    if (!isEnabled(AnimationCategory.SCROLL_REVEAL)) return;

    const ctx = gsap.context(() => {
      if (refs.title.current && refs.body.current) {
        revealFromUnder([refs.title.current, refs.body.current], refs.header.current!, {
          stagger: 0.1,
          duration: 1,
        });
      }
    }, refs.container);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnabled]);
}
