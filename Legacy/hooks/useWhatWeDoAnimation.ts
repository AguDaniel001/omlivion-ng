"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

gsap.registerPlugin(ScrollTrigger);

/**
 * Refs required for the WhatWeDo animation.
 * Includes the main containers and an array of refs for each of the 3 stages.
 */
export interface WhatWeDoAnimationRefs {
  container: React.RefObject<HTMLDivElement | null>; // The pinning container (usually the full section)
  section: React.RefObject<HTMLDivElement | null>;   // The centered content wrapper
  button: React.RefObject<HTMLDivElement | null>;    // The "View our services" button
  overline: React.RefObject<HTMLDivElement | null>;  // The "WHAT WE DO" text
  stages: {
    watermark: React.RefObject<HTMLDivElement | null>; // Large background text
    description: React.RefObject<HTMLDivElement | null>; // Bottom-right text description
    image: React.RefObject<HTMLDivElement | null>;     // The centered rotating image container
  }[];
}

export function useWhatWeDoAnimation(refs: WhatWeDoAnimationRefs) {
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const isScrollRevealEnabled = isEnabled(AnimationCategory.SCROLL_REVEAL);

    // Safety check: Don't run if critical elements aren't rendered yet
    if (!refs.container.current || !refs.section.current || !refs.button.current || !refs.overline.current) return;

    if (!isScrollRevealEnabled) {
      // If disabled, ensure everything is visible and static
      gsap.set([refs.button.current, refs.overline.current], { opacity: 1 });
      refs.stages.forEach((stage) => {
        gsap.set([stage.watermark.current, stage.description.current, stage.image.current], {
          opacity: 1,
          pointerEvents: "auto",
        });
        gsap.set(stage.image.current, { clipPath: "inset(0% 0% 0% 0%)" });
      });
      return;
    }

    const mm = gsap.matchMedia(refs.container);

    mm.add("(min-width: 768px)", () => {
      gsap.context(() => {
        /**
         * 1. THE MAIN TIMELINE
         * We use a paused timeline and "tween" between labels based on scroll progress.
         */
        const tl = gsap.timeline({ paused: true });
        
        /**
         * INTRO ANIMATION (Stage 0 Entry)
         * Fades in the first stage and the button when the section is first reached.
         */
        tl.to(refs.overline.current, { opacity: 0.8, duration: 1.5, ease: "power2.out" })
          .to(refs.stages[0].watermark.current, { opacity: 0.6, duration: 2, ease: "power2.out" }, "<0.2")
          .to(refs.stages[0].description.current, { opacity: 1, duration: 2, ease: "power2.out" }, "<0.2")
          .to(refs.stages[0].image.current, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power2.out" }, "<")
          .to(refs.button.current, { opacity: 1, duration: 2, ease: "power2.out" }, "<0.2")
          .set(refs.stages[0].description.current, { pointerEvents: "auto" })
          .addLabel("stage0");

        /**
         * TRANSITION: STAGE 0 -> STAGE 1
         */
        // Exit Stage 0
        tl.to(refs.stages[0].watermark.current, { opacity: 0, duration: 1.2, ease: "power2.inOut" }, "+=0.2")
          .to(refs.stages[0].description.current, { opacity: 0, duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[0].image.current, { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[0].image.current?.querySelectorAll('img') ?? [], { scale: 1.2, duration: 1.2, ease: "power2.inOut" }, "<")
          .set(refs.stages[0].description.current, { pointerEvents: "none" })
          
        // Enter Stage 1
          .set(refs.stages[1].image.current?.querySelectorAll('img') ?? [], { scale: 1 })
          .to(refs.stages[1].watermark.current, { opacity: 0.6, duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[1].description.current, { opacity: 1, duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[1].image.current, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.2, ease: "power2.inOut" }, "<")
          .set(refs.stages[1].description.current, { pointerEvents: "auto" })
          .addLabel("stage1");

        /**
         * TRANSITION: STAGE 1 -> STAGE 2
         */
        // Exit Stage 1
        tl.to(refs.stages[1].watermark.current, { opacity: 0, duration: 1.2, ease: "power2.inOut" }, "+=0.2")
          .to(refs.stages[1].description.current, { opacity: 0, duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[1].image.current, { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[1].image.current?.querySelectorAll('img') ?? [], { scale: 1.2, duration: 1.2, ease: "power2.inOut" }, "<")
          .set(refs.stages[1].description.current, { pointerEvents: "none" })
          
        // Enter Stage 2
          .set(refs.stages[2].image.current?.querySelectorAll('img') ?? [], { scale: 1 })
          .to(refs.stages[2].watermark.current, { opacity: 0.6, duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[2].description.current, { opacity: 1, duration: 1.2, ease: "power2.inOut" }, "<")
          .to(refs.stages[2].image.current, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.2, ease: "power2.inOut" }, "<")
          .set(refs.stages[2].description.current, { pointerEvents: "auto" })
          .addLabel("stage2");

        /**
         * FINAL FADEOUT
         */
        tl.to(refs.section.current, { opacity: 0, y: -50, duration: 1.5, ease: "power2.inOut" }) // Removed gap for immediate response
          .addLabel("fadeout");

        /**
         * 2. INITIAL STATES
         * Hide everything initially so the intro animation can bring them in.
         */
        refs.stages.forEach((stage) => {
          gsap.set([stage.watermark.current, stage.description.current, stage.image.current], {
            opacity: 0,
            pointerEvents: "none",
          });
          gsap.set(stage.image.current, { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(stage.image.current?.querySelectorAll('img') ?? [], { scale: 1 });
        });
        gsap.set([refs.button.current, refs.overline.current], { opacity: 0 });

        /**
         * 3. SCROLL TRIGGER
         * Pins the section and calculates which stage should be active based on progress.
         */
        let currentStage = ""; 

        ScrollTrigger.create({
          trigger: refs.container.current,
          start: "top top",      
          end: "+=600%",         // Increased scroll distance for more "scrolls" per stage
          pin: true,             
          pinSpacing: true,      
          anticipatePin: 1,      
          onUpdate: (self) => {
            const progress = self.progress;
            let newStage = "stage0";
            
            // Tightened breakpoints to reduce "dead" scroll at the end
            if (progress > 0.30 && progress <= 0.60) {
              newStage = "stage1";
            } else if (progress > 0.60 && progress <= 0.96) {
              newStage = "stage2";
            } else if (progress > 0.96) {
              newStage = "fadeout";
            }
            
            if (newStage !== currentStage) {
              currentStage = newStage;
              tl.tweenTo(newStage, {
                duration: 3,         
                ease: "power2.inOut",  
                overwrite: true        
              });
            }
          },
        });

      }, refs.container);
    });

    // Cleanup: Kill all GSAP animations and ScrollTriggers inside this context on unmount
    return () => mm.revert();
  }, [refs.container, refs.section, refs.stages, refs.overline, refs.button, isEnabled]);
}
