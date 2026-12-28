"use client";

import { useRef } from "react";
import DaSectionContainer from "@/components/layout/DaSectionContainer";
import { useHeroAnimation } from "@/hooks/useHeroAnimation";
import { HeroContent } from "./HeroContent";
import { HeroDecorations } from "./HeroDecorations";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgFillRef = useRef<HTMLDivElement>(null);
  const overlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const spark1Ref = useRef<HTMLDivElement>(null);
  const spark2Ref = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  const vGradientRef = useRef<SVGLinearGradientElement>(null);
  const othersGradientRef = useRef<SVGLinearGradientElement>(null);
  const otherPathsRef = useRef<SVGGElement>(null);
  const vPathRef = useRef<SVGPathElement>(null);
  const svgWrapperRef = useRef<HTMLDivElement>(null);

  // Orchestrate animations via custom hook
  useHeroAnimation({
    section: sectionRef,
    bgFill: bgFillRef,
    overline: overlineRef,
    headline: headlineRef,
    body: bodyRef,
    cta: ctaRef,
    spark1: spark1Ref,
    spark2: spark2Ref,
    vGradient: vGradientRef,
    othersGradient: othersGradientRef,
    otherPaths: otherPathsRef,
    vPath: vPathRef,
    svgWrapper: svgWrapperRef,
    circle: circleRef,
  });

  return (
    <section
      data-theme="dark"
      ref={sectionRef}
      className="relative overflow-hidden bg-white min-h-screen "
    >
      <div ref={bgFillRef} className="absolute inset-0 bg-dark z-0" />

      <HeroDecorations
        circleRef={circleRef}
        spark1Ref={spark1Ref}
        spark2Ref={spark2Ref}
        svgWrapperRef={svgWrapperRef}
        vGradientRef={vGradientRef}
        othersGradientRef={othersGradientRef}
        otherPathsRef={otherPathsRef}
        vPathRef={vPathRef}
      />

      <DaSectionContainer className="relative z-10 flex min-h-screen flex-col da-flex-center max-w-[1200px] mx-auto min-xl:!px-0">
        <div className="relative z-10 flex w-full items-center justify-between gap-12 pt-5 2xl:pt-20">
          <HeroContent
            headlineRef={headlineRef}
            overlineRef={overlineRef}
            bodyRef={bodyRef}
            ctaRef={ctaRef}
          />
          <div className="flex-1 hidden lg:block" />
        </div>
      </DaSectionContainer>
    </section>
  );
}
