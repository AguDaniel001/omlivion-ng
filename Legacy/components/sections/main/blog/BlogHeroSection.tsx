"use client";

import { useRef, useEffect } from "react";
import { DaImage } from "@/components/ui/image/DaImage";
import { getImageNameFromPath, DaImageName } from "@/components/ui/image/daImage.registry";
import { Container, Stack } from "@/components/layout";
import DaText from "@/components/ui/typography/DaText";
import { usePageHeroAnimation } from "@/hooks/usePageHeroAnimation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

interface BlogHeroSectionProps {
  overline?: string;
  headline?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  imageSrc?: string;
}

export default function BlogHeroSection({
  overline = "Web & Digital Design",
  headline = "How the Next Gen of B2B Websites are Accelerating Business Growth",
  imageSrc = "/assets/images/thumbnails/pattern1.webp",

}: BlogHeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);

  const { isEnabled } = useAnimationSettings();

  const headlineText = typeof headline === 'string' ? headline : "";
  const headlineWords = headlineText.split(" ");

  // Orchestrate entrance animations
  usePageHeroAnimation({
    section: sectionRef,
    overline: overlineRef,
    headline: headlineRef,
    description: descriptionRef,
    cta: ctaRef,
    circle: circleRef,
  });

  // Scroll-triggered zoom animation
  useEffect(() => {
    const isHeroZoomEnabled = isEnabled(AnimationCategory.HERO_ZOOM);
    if (!isHeroZoomEnabled) {
      if (bgImageRef.current) gsap.set(bgImageRef.current, { scale: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (bgImageRef.current) {
        gsap.fromTo(bgImageRef.current, 
          { scale: 1.15 }, 
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [imageSrc, isEnabled]); // Re-run if image or settings change

  return (
    <section data-theme="dark" ref={sectionRef} className="relative overflow-hidden h-screen md:h-[110vh] border-white  bg-black pt-18">
      {/* Background Image & Overlay - Fixed via clip-path */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ clipPath: "inset(0)" }}>
        <div 
          ref={bgImageRef}
          className="fixed inset-0 will-change-transform"
        >
          <DaImage
            name={getImageNameFromPath(imageSrc) as DaImageName}
            alt={headline || "Blog Hero"}
            fill
            priority
            variant="full"
            className="object-cover"
          />
        </div>
        <div className="fixed inset-0 bg-black/70" />
      </div>

      <Container size="default" className="relative z-10 flex h-full items-center xl:!px-0">
        <Stack gap="md" className="w-full max-w-4xl flex-shrink-0 mb-space-5 md:mb-space-6">
          <div ref={overlineRef} style={{ opacity: 0 }}>
            <DaText variant="overline" leading="relaxed" size="base">
              {overline}
            </DaText>
          </div>

          <div ref={headlineRef}>
            <DaText className="pl-space-3 md:pl-space-4 flex flex-wrap max-w-2xl 2xl:max-w-5xl" size="5xl2" variant="headlineLg" color="white">
              {headlineWords.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.25em] leading-[1.3]">
                  <span className="word-inner inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </DaText>
          </div>
        </Stack>
        <div className="flex-1 hidden lg:block" />
      </Container>
    </section>
  );
}
