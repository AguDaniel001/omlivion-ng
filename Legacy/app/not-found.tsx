'use client';

import { useEffect, useState, useCallback, useLayoutEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import DaSectionContainer from "@/components/layout/DaSectionContainer";
import DaText from "@/components/ui/typography/DaText";
import DaButton from "@/components/ui/buttons/DaButton";
import { Spark } from "@/components/ui/Spark";
import { Circle } from "@/components/ui/Circle";
import gsap from "gsap";
import DaMetadata from '@/components/layout/DaMetadata';

export default function NotFound() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(15);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNavigateBack = useCallback(() => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  }, [router]);

  useEffect(() => {
    document.body.classList.add("is-404-page");
    return () => {
      document.body.classList.remove("is-404-page");
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;

    if (countdown <= 0) {
      handleNavigateBack();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, isPaused, handleNavigateBack]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Set initial states for entrance animation
      gsap.set(".animate-overline", { opacity: 0, y: 15 });
      gsap.set(".animate-headline", { opacity: 0, y: 30 });
      gsap.set(".animate-cta", { opacity: 0, scale: 0.95 });
      gsap.set(".animate-desc", { opacity: 0, x: 20 });
      gsap.set(".animate-decorator", { opacity: 0, scale: 0.9 });

      tl.to(".animate-overline", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
        .to(".animate-headline", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.45")
        .to(".animate-desc", { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, "-=0.5")
        .to(".animate-cta", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" }, "-=0.3")
        .to(".animate-decorator", { opacity: 0.35, scale: 1, duration: 1, ease: "power2.out" }, "-=0.5");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata title="404 - Page Not Found" description="The page you're looking for doesn't exist. Let's get you back on track." />
      
      <section
        data-theme="dark"
        ref={containerRef}
        className="relative overflow-hidden bg-bg-dark min-h-screen flex items-center justify-center w-full"
      >
        {/* Animated Background Fill */}
        <div className="absolute inset-0 bg-dark z-0" />

        {/* Decorative elements */}
        <div className="animate-decorator absolute inset-0 pointer-events-none z-0">
          <Circle 
            size="120vh" 
            stroke="var(--color-primary-white)" 
            strokeOpacity={0.06} 
            className="absolute -right-1/4 -bottom-1/3" 
          />
          <Spark 
            variant="spark1" 
            color="#ffffff20" 
            accentColor="var(--color-primary-brand)" 
            className="w-40 h-40 absolute right-16 bottom-16 max-md:right-8 max-md:bottom-8 animate-pulse" 
          />
        </div>

        <DaSectionContainer className="relative z-10 flex min-h-screen flex-col da-flex-center max-w-[1200px] mx-auto min-xl:!px-0 justify-center w-full">
          {/* Main Structural Split Layout */}
          <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-16">
            
            {/* Left Side Hierarchy: Hero Element */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center select-none">
              {/* Overline */}
              <div className="animate-overline">
                <DaText variant="overline" className="text-[#E24A24] tracking-[0.4em] mb-2">
                  Sorry about that
                </DaText>
              </div>

              {/* Big Headline */}
              <div className="animate-headline">
                <h1 className="text-[10rem] sm:text-[13rem] lg:text-[15rem] font-bold leading-none tracking-tighter text-white font-montserrat">
                  404
                </h1>
              </div>
              
              {/* Functional Navigation Action Container */}
              <div className="animate-cta mt-6 flex flex-col items-center lg:items-end gap-4 w-full">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <DaButton
                    variant="circle-plus"
                    onClick={handleNavigateBack}
                  >
                    Go back
                  </DaButton>
                  <DaButton
                    variant="circle-plus"
                    href="/"
                  >
                    Home
                  </DaButton>
                </div>

                {/* Smart Micro-Copy Countdown Controller */}
                <button
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="text-[16px] tracking-wider text-zinc-400 hover:text-zinc-200 transition-colors duration-200 flex items-center gap-2 cursor-pointer outline-none font-medium"
                  aria-label={isPaused ? "Resume auto-navigation" : "Pause auto-navigation"}
                >
                  <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${isPaused ? 'bg-amber-500' : 'bg-[#E24A24]'}`} />
                  {isPaused ? (
                    'Autopilot paused. Click to resume.'
                  ) : (
                    <>Auto-routing back in <span className="font-mono font-bold text-white">{countdown}s</span> (Hold)</>
                  )}
                </button>
              </div>
            </div>

            {/* Right Side Hierarchy: Context Summary */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-start lg:border-l lg:border-border/30 lg:pl-16 min-h-[100px]">
              <div className="animate-desc">
                <DaText variant="bodyLg" className="max-w-md text-center lg:text-left text-text-secondary leading-relaxed font-light">
                  We couldn&apos;t find the page you came for.
                </DaText>
              </div>
            </div>

          </div>
        </DaSectionContainer>
      </section>
    </div>
  );
}
