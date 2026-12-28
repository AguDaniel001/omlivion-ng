"use client";

import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getDeviceType } from "@/lib/animation-settings";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

// Keeps the cinematic entrance tied to a full page load, like the legacy site.
let hasPlayedFullAnimation = false;

export interface HeroAnimationRefs {
  section: React.RefObject<HTMLElement | null>;
  bgFill: React.RefObject<HTMLDivElement | null>;
  overline: React.RefObject<HTMLDivElement | null>;
  headline: React.RefObject<HTMLDivElement | null>;
  body: React.RefObject<HTMLDivElement | null>;
  cta: React.RefObject<HTMLDivElement | null>;
  spark1: React.RefObject<HTMLDivElement | null>;
  spark2: React.RefObject<HTMLDivElement | null>;
  vGradient: React.RefObject<SVGLinearGradientElement | null>;
  othersGradient: React.RefObject<SVGLinearGradientElement | null>;
  otherPaths: React.RefObject<SVGGElement | null>;
  vPath: React.RefObject<SVGPathElement | null>;
  svgWrapper: React.RefObject<HTMLDivElement | null>;
  circle: React.RefObject<SVGCircleElement | null>;
}

/**
 * Port of Legacy/hooks/useHeroAnimation.ts using the same GSAP timelines,
 * custom eases and scroll-reset behaviour.
 */
export function useHeroAnimation(refs: HeroAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isEntranceEnabled = isEnabled("entrance");
    const isParallaxEnabled = isEnabled("parallax");
    const { isMobile } = getDeviceType();

    const ctx = gsap.context(() => {
      const ON_DARK_COLOR = "#272628";

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        paused: !isEntranceEnabled && !hasPlayedFullAnimation,
      });

      if (refs.circle.current) {
        const radius = refs.circle.current.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;
        gsap.set(refs.circle.current, {
          strokeDasharray: circumference,
          strokeDashoffset:
            isEntranceEnabled && !isMobile ? circumference : 0,
          rotation: -90,
          transformOrigin: "50% 50%",
        });
      }

      if (
        isParallaxEnabled &&
        !isMobile &&
        refs.section.current &&
        refs.svgWrapper.current
      ) {
        gsap.fromTo(
          refs.svgWrapper.current,
          { y: 250 },
          {
            y: -250,
            ease: "none",
            scrollTrigger: {
              trigger: refs.section.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        if (refs.spark1.current) {
          gsap.fromTo(
            refs.spark1.current,
            { y: 400 },
            {
              y: -400,
              ease: "none",
              scrollTrigger: {
                trigger: refs.section.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        if (refs.spark2.current) {
          gsap.fromTo(
            refs.spark2.current,
            { y: -150 },
            {
              y: 150,
              ease: "none",
              scrollTrigger: {
                trigger: refs.section.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      }

      const triggerReveal = (isReset = false) => {
        const revealTl = gsap.timeline();
        const vStops = refs.vGradient.current?.querySelectorAll("stop");

        revealTl.set(
          refs.othersGradient.current,
          { attr: { x1: "100%", x2: "200%" } },
          0,
        );

        if (vStops) {
          revealTl.set(vStops[0], { stopColor: "black" }, 0);
          revealTl.set(vStops[1], { stopColor: "black" }, 0);
          revealTl.set(vStops[2], { stopColor: ON_DARK_COLOR }, 0);
          revealTl.set(vStops[3], { stopColor: ON_DARK_COLOR }, 0);
        }

        revealTl.set(
          refs.vGradient.current,
          { attr: { x1: "100%", x2: "200%" } },
          0,
        );

        if (!isReset) {
          revealTl.to(
            [refs.othersGradient.current, refs.vGradient.current],
            {
              attr: { x1: "-100%", x2: "0%" },
              duration: isEntranceEnabled && !isMobile ? 1.8 : 0,
              ease: "custom-1",
            },
            0.1,
          );
        }

        return revealTl;
      };

      if (!isMobile) {
        ScrollTrigger.create({
          trigger: refs.section.current,
          start: "top top",
          onLeave: () => triggerReveal(true),
          onEnterBack: () => triggerReveal(false),
        });
      }

      if (hasPlayedFullAnimation || !isEntranceEnabled) {
        gsap.set(refs.bgFill.current, { scaleX: 1 });
        gsap.set(refs.overline.current, { y: 0, opacity: 1 });
        gsap.set(refs.body.current, { y: 0, opacity: 1 });
        gsap.set(refs.cta.current, { y: 0, opacity: 1 });

        const words = refs.headline.current?.querySelectorAll(".word-inner");
        if (words) gsap.set(words, { y: "0%" });

        const spark1Points =
          refs.spark1.current?.querySelectorAll(".spark-point");
        const spark2Points =
          refs.spark2.current?.querySelectorAll(".spark-point");
        if (spark1Points) gsap.set(spark1Points, { scale: 1, opacity: 1 });
        if (spark2Points) gsap.set(spark2Points, { scale: 1, opacity: 1 });

        triggerReveal(false);
        if (refs.circle.current) {
          gsap.set(refs.circle.current, { strokeDashoffset: 0 });
        }
        hasPlayedFullAnimation = true;
      } else if (isMobile) {
        gsap.set(refs.bgFill.current, { scaleX: 1 });
        triggerReveal(false);
        if (refs.circle.current) {
          gsap.set(refs.circle.current, { strokeDashoffset: 0 });
        }

        tl.fromTo(
          refs.overline.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
        );

        const words = refs.headline.current?.querySelectorAll(".word-inner");
        if (words) {
          tl.fromTo(
            words,
            { y: "110%" },
            { y: "0%", duration: 1, stagger: 0.1, ease: "power4.out" },
            "-=0.7",
          );
        }

        tl.fromTo(
          [refs.body.current, refs.cta.current],
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
          "-=0.7",
        );

        hasPlayedFullAnimation = true;
      } else {
        tl.fromTo(
          refs.vGradient.current,
          { attr: { x1: "-100%", x2: "0%" } },
          {
            attr: { x1: "100%", x2: "200%" },
            duration: 1.5,
            ease: "custom-1",
          },
        );

        tl.fromTo(
          refs.bgFill.current,
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 1.6, ease: "custom-1" },
          "-=0.5",
        );

        tl.add(triggerReveal(), "<");
        tl.addLabel("bgStart", "<");
        tl.addLabel("bgHalfway", "bgStart+=0.8");
        tl.addLabel("bgDone");

        const spark1Points =
          refs.spark1.current?.querySelectorAll(".spark-point");
        const spark2Points =
          refs.spark2.current?.querySelectorAll(".spark-point");

        if (spark1Points && spark1Points.length > 0) {
          tl.fromTo(
            spark1Points,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              stagger: { each: 0.04, from: "random" },
              ease: "back.out(2)",
            },
            "bgHalfway",
          );
        }

        if (spark2Points && spark2Points.length > 0) {
          tl.fromTo(
            spark2Points,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              stagger: { each: 0.04, from: "random" },
              ease: "back.out(2)",
            },
            "<0.1",
          );
        }

        tl.fromTo(
          refs.overline.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "bgHalfway",
        );

        const words = refs.headline.current?.querySelectorAll(".word-inner");
        if (words) {
          tl.fromTo(
            words,
            { y: "110%" },
            { y: "0%", duration: 1, stagger: 0.1, ease: "power4.out" },
            "-=0.7",
          );
        }

        tl.fromTo(
          [refs.body.current, refs.cta.current],
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
          "-=0.7",
        );

        if (refs.circle.current) {
          const radius = refs.circle.current.r.baseVal.value;
          const circumference = 2 * Math.PI * radius;
          tl.fromTo(
            refs.circle.current,
            {
              strokeDasharray: circumference,
              strokeDashoffset: -circumference,
              rotation: -90,
              transformOrigin: "50% 50%",
            },
            {
              strokeDashoffset: 0,
              duration: 10,
              ease: "power1.inOut",
            },
            "bgHalfway",
          );
        }

        hasPlayedFullAnimation = true;
      }
    }, refs.section);

    return () => ctx.revert();
    // Re-run only when animation settings change; refs are stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnabled]);
}
