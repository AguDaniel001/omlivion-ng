"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import DaButton from "@/components/ui/buttons/DaButton";

import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

interface NavActionsProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isDarkElements: boolean;
}

export default function NavActions({
  isOpen,
  setIsOpen,
  isDarkElements,
}: NavActionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const hasAnimatedIn = useRef(false);
  const { isEnabled } = useAnimationSettings();

  const handleMagnet = (e: React.MouseEvent) => {
    if (!isEnabled(AnimationCategory.INTERACTIVE)) return;
    const btn = hamburgerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    gsap.to(btn, {
      x: x * 1.5,
      y: y * 1.5,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const resetMagnet = () => {
    if (!isEnabled(AnimationCategory.INTERACTIVE)) return;
    gsap.to(hamburgerRef.current, {
      x: 0,
      y: 0,
      duration: 1,
      ease: "elastic.out(1, 0.9)",
      overwrite: "auto",
    });
  };

  useLayoutEffect(() => {
    if (containerRef.current && !hasAnimatedIn.current) {
      const isEntranceEnabled = isEnabled(AnimationCategory.ENTRANCE);
      if (isEntranceEnabled) {
        gsap.from(containerRef.current, {
          y: -50,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.1,
        });
      } else {
        gsap.set(containerRef.current, { y: 0, opacity: 1 });
      }
      hasAnimatedIn.current = true;
    }
  }, [isEnabled]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        color: isDarkElements ? "var(--color-dark)" : "var(--color-white)",
        duration: 0.5,
        ease: "power2.inOut",
        overwrite: "auto"
      });
    }, containerRef);
    return () => ctx.revert();
  }, [isDarkElements]);

  const colorClass = isDarkElements ? "text-dark" : "text-white";
  const hamburgerBg = isDarkElements ? "bg-black" : "bg-white";
  const hamburgerSpan = isDarkElements ? "bg-white" : "bg-black";
  const blendClass = isDarkElements ? "mix-blend-multiply" : "mix-blend-screen";

  return (
    <div ref={containerRef} className="flex gap-3 pointer-events-auto ">
      <div className=" flex items-center max-md:hidden ">
        <DaButton href="/contact" variant="underline" className={`my-auto z-[110] transition-all duration-100 ease-in-out ${colorClass}`} >let&apos;s talk</DaButton>
      </div>

      <div 
        className="z-[120] da-flex-center w-16 h-16 max-md:-mr-3 -mr-6 "
        onMouseMove={handleMagnet}
        onMouseLeave={resetMagnet}
      >
        <button
          ref={hamburgerRef}
          onClick={() => setIsOpen(!isOpen)}
          data-magnetic="true"
          aria-label="Toggle menu"
          className={`group da-flex-center w-10 h-10 rounded-full transition-colors duration-100 ease-in-out active:scale-95  ${hamburgerBg} ${blendClass}`}
        >
          <div className="relative flex flex-col items-end justify-center w-5 gap-1 z-10  ">
            <span className={`block w-full h-0.5 transition-all duration-500 ${hamburgerSpan} ${isOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block w-full h-0.5 !w-4 transition-all duration-500 ${hamburgerSpan} ${isOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`block w-full h-0.5 transition-all duration-500 ${hamburgerSpan} ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>
    </div>
  );
}
