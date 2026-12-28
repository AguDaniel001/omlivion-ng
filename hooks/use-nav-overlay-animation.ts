"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

export interface NavOverlayAnimationRefs {
  overlay: React.RefObject<HTMLDivElement | null>;
  circle: React.RefObject<HTMLDivElement | null>;
  links: React.RefObject<HTMLDivElement | null>;
  contact: React.RefObject<HTMLDivElement | null>;
  menu: React.RefObject<HTMLDivElement | null>;
}

/**
 * Port of Legacy/hooks/useNavOverlayAnimation.ts.
 * The circle scales up from the top-right corner, menu items slide in with a
 * stagger and the contact column rises in last. Closing reverses the sequence.
 */
export function useNavOverlayAnimation(
  refs: NavOverlayAnimationRefs,
  isOpen: boolean,
) {
  const ctxRef = useRef<gsap.Context | null>(null);
  const hasMountedRef = useRef(false);
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    ctxRef.current = gsap.context(() => {}, refs.overlay);
    return () => ctxRef.current?.revert();
  }, [refs.overlay]);

  useLayoutEffect(() => {
    const isFirstRender = !hasMountedRef.current;
    hasMountedRef.current = true;

    // The overlay starts hidden in CSS. Do not run a phantom close timeline on
    // first mount (it could race with an immediate open).
    if (isFirstRender && !isOpen) return;

    const isNavEnabled = isEnabled("navOverlay");
    const isMobile =
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(max-width: 767px)").matches
        : false;

    let cleanup: (() => void) | undefined;

    ctxRef.current?.add(() => {
      const tl = gsap.timeline({
        onStart: () => {
          if (isOpen) {
            gsap.set(refs.overlay.current, { autoAlpha: 1 });
          }
        },
      });

      const duration = isNavEnabled ? 0.7 : 0;
      const contentDuration = isNavEnabled ? 0.6 : 0;
      const stagger = isNavEnabled ? (isMobile ? 0.03 : 0.05) : 0;
      const circleScale = isMobile ? 110 : 260;

      if (isOpen) {
        tl.to(refs.circle.current, {
          scale: circleScale,
          duration,
          ease: "ease-4",
          overwrite: true,
        });

        const linkChildren = Array.from(refs.links.current?.children || []);
        tl.fromTo(
          [refs.menu.current, ...linkChildren].filter(Boolean),
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: contentDuration,
            stagger,
            ease: "ease-4",
            overwrite: true,
          },
          isNavEnabled ? (isMobile ? "-=0.8" : "-=0.5") : 0,
        );

        tl.fromTo(
          refs.contact.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: contentDuration,
            ease: "ease-4",
            overwrite: true,
          },
          isNavEnabled ? "<0.1" : 0,
        );
      } else {
        const closeDuration = isNavEnabled ? (isMobile ? 0.2 : 0.3) : 0;
        const closeCircleDuration = isNavEnabled ? (isMobile ? 0.9 : 0.6) : 0;

        tl.to(refs.contact.current, {
          y: 50,
          opacity: 0,
          duration: closeDuration,
          ease: "power3.in",
          overwrite: true,
        });

        const linkChildren = Array.from(refs.links.current?.children || []);
        tl.to(
          [...linkChildren].reverse().filter(Boolean),
          {
            x: -50,
            opacity: 0,
            duration: closeDuration,
            stagger: isNavEnabled ? 0.03 : 0,
            ease: "power3.in",
            overwrite: true,
          },
          "<",
        );

        tl.to(
          refs.menu.current,
          {
            x: -50,
            opacity: 0,
            duration: closeDuration,
            ease: "power3.in",
            overwrite: true,
          },
          "<",
        );

        tl.to(
          refs.circle.current,
          {
            scale: 0,
            duration: closeCircleDuration,
            ease: "power2.inOut",
            overwrite: true,
            onComplete: () => {
              gsap.set(refs.overlay.current, { autoAlpha: 0 });
            },
          },
          isNavEnabled ? "-=0.5" : 0,
        );
      }

      cleanup = () => tl.kill();
    });

    return () => {
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isEnabled]);
}
