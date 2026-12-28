"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils/utils";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

interface CirclePlusButtonProps extends React.HTMLAttributes<HTMLElement> {
  href?: string;
  target?: string;
  rel?: string;
  children: string;
  circleClassName?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function CirclePlusButton({ 
  children, 
  className, 
  href, 
  target, 
  rel, 
  circleClassName,
  type,
  disabled,
  ...props 
}: CirclePlusButtonProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!circleRef.current || !containerRef.current) return;
      
      const updatePos = () => {
        if (!circleRef.current || !containerRef.current) return;
        const h = containerRef.current.offsetHeight;
        gsap.set(circleRef.current, { width: h, x: 0 });
      };

      updatePos();
      window.addEventListener("resize", updatePos);
      return () => window.removeEventListener("resize", updatePos);
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const onMouseEnter = () => {
    if (!circleRef.current || !containerRef.current) return;
    const h = containerRef.current.offsetHeight;
    const w = containerRef.current.offsetWidth;
    const isUIEnabled = isEnabled(AnimationCategory.UI_ELEMENTS);
    
    gsap.timeline({ overwrite: "auto" })
      .to(circleRef.current, { width: w, x: 0, duration: isUIEnabled ? 0.3 : 0, ease: "power2.inOut" })
      .to(circleRef.current, { width: h, x: w - h, duration: isUIEnabled ? 0.3 : 0, ease: "power2.inOut" });
  };

  const onMouseLeave = () => {
    if (!circleRef.current || !containerRef.current) return;
    const h = containerRef.current.offsetHeight;
    const w = containerRef.current.offsetWidth;
    const isUIEnabled = isEnabled(AnimationCategory.UI_ELEMENTS);
    
    gsap.timeline({ overwrite: "auto" })
      .to(circleRef.current, { width: w, x: 0, duration: isUIEnabled ? 0.45 : 0, ease: "power2.inOut" })
      .to(circleRef.current, { width: h, x: 0, duration: isUIEnabled ? 0.45 : 0, ease: "power2.inOut" });
  };

  const content = (
    <>
      <div 
        ref={circleRef}
        className={cn(
          "absolute h-full left-0 top-0 -z-10 pointer-events-none rounded-full",
          circleClassName || "bg-bg-grey"
        )}
      />
      <span className="whitespace-nowrap">{children.toUpperCase()}</span>
      <div className="da-flex-center w-3 h-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-full h-full">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );

  const sharedClasses = cn(
    "relative flex items-center gap-6 px-4.5 pr-3.5 py-3 uppercase group font-bold text-sm isolate overflow-hidden text-text-primary tracking-widest cursor-pointer font-neueplak rounded-full transition-colors duration-300 w-fit",
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        ref={containerRef}
        {...props}
        target={target}
        rel={rel}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={sharedClasses}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      ref={containerRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={sharedClasses}
      {...props}
    >
      {content}
    </button>
  );
}
