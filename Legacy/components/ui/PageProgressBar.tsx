"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useThemeDetection } from "@/lib/gsap/gsapTheme";

import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

gsap.registerPlugin(ScrollTrigger);

const PageProgressBar: React.FC = () => {
  const progressRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isLight = useThemeDetection();
  const { isEnabled } = useAnimationSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !isEnabled(AnimationCategory.UI_ELEMENTS)) return;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [mounted, isEnabled]);

  if (!mounted || !isEnabled(AnimationCategory.UI_ELEMENTS)) return null;

  const barColorClass = isLight ? "bg-dark" : "bg-white";
  const trackColorClass = isLight ? "bg-transparent" : "bg-transparent";

  return (
    <div 
      ref={containerRef}
      className="hidden md:flex fixed right-0 top-0 w-1 h-full z-[100] flex-col items-center pointer-events-none"
    >
      <div className={`w-full h-full relative transition-colors duration-500 ${trackColorClass}`}>
        <div 
          ref={progressRef}
          className={`absolute top-0 left-0 w-full transition-colors duration-500 ${barColorClass} origin-top`}
          style={{ height: '0%' }}
        />
      </div>
    </div>
  );
};

export default PageProgressBar;
