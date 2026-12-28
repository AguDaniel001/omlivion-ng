"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

export default function SmoothScrolling() {
  const pathname = usePathname();
  const { isEnabled } = useAnimationSettings();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!isEnabled(AnimationCategory.SMOOTH_SCROLL)) return;

    let lenis;
    let cleanup;

    async function init() {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1,
        smoothWheel: true,
        wheelMultiplier: 1.2,
        touchMultiplier: 2,
        infinite: false,
      });

      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      const tickerId = gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        lenis.destroy();
        lenisRef.current = null;
        gsap.ticker.remove(tickerId);
      };
    }

    init();

    return () => {
      if (cleanup) cleanup();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const handleRouteChange = () => {
      setTimeout(() => {
        try {
          window.scrollTo(0, 0);
          lenis.scrollTo(0, { immediate: true });
        } catch {}
      }, 100);
    };

    handleRouteChange();
  }, [pathname]);

  return null;
}
