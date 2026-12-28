"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils/utils";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

interface SolidBlackButtonProps extends React.HTMLAttributes<HTMLElement> {
  href?: string;
  target?: string;
  rel?: string;
  children: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function SolidBlackButton({ 
  children, 
  className, 
  href, 
  target, 
  rel, 
  type,
  disabled,
  ...props 
}: SolidBlackButtonProps) {
  const plusRef = useRef<HTMLDivElement>(null);
  const { isEnabled } = useAnimationSettings();

  const onMouseEnter = () => {
    const isUIEnabled = isEnabled(AnimationCategory.UI_ELEMENTS);
    gsap.to(plusRef.current, { 
      rotation: isUIEnabled ? 90 : 0, 
      duration: isUIEnabled ? 0.3 : 0, 
      ease: "power2.out" 
    });
  };

  const onMouseLeave = () => {
    const isUIEnabled = isEnabled(AnimationCategory.UI_ELEMENTS);
    gsap.to(plusRef.current, { 
      rotation: 0, 
      duration: isUIEnabled ? 0.3 : 0, 
      ease: "power2.out" 
    });
  };

  const content = (
    <>
      <span>{children}</span>
      <div ref={plusRef} className="ml-4 da-flex-center w-3 h-3 text-gray-400 group-hover:text-white transition-colors">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-full h-full">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );

  const sharedClasses = cn(
    "flex items-center justify-between bg-[#111111] hover:bg-bg-accent duration-700 ease-in-out text-white px-8 py-4 rounded-full transition-colors group uppercase font-bold text-xs tracking-[0.2em] font-neueplak",
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        {...props}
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
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={sharedClasses}
      {...props}
    >
      {content}
    </button>
  );
}
