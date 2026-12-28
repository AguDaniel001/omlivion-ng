"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils/utils";
import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

interface UnderlineButtonProps extends React.HTMLAttributes<HTMLElement> {
  href?: string;
  target?: string;
  rel?: string;
  children: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function UnderlineButton({ 
  children, 
  className, 
  href, 
  target, 
  rel, 
  type,
  disabled,
  ...props 
}: UnderlineButtonProps) {
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const underlineRef = useRef<HTMLDivElement>(null);
  const { isEnabled } = useAnimationSettings();
  
  const animateUnderlineCycle = () => {
    const underline = underlineRef.current;
    if (!underline) return;

    const isUIEnabled = isEnabled(AnimationCategory.UI_ELEMENTS);
    gsap.killTweensOf(underline);
    const tl = gsap.timeline({ overwrite: true });

    tl.set(underline, { transformOrigin: "right center" })
      .to(underline, {
        scaleX: 0,
        duration: isUIEnabled ? 0.22 : 0,
        ease: "power2.in",
      })
      .set(underline, { transformOrigin: "left center" })
      .to(underline, {
        scaleX: 1,
        duration: isUIEnabled ? 0.26 : 0,
        ease: "power2.out",
      });

    return tl;
  };

  const onMouseEnter = () => {
    animateUnderlineCycle();

    const isUIEnabled = isEnabled(AnimationCategory.UI_ELEMENTS);
    if (!isUIEnabled) return;

    gsap.to(charsRef.current, {
      y: -7,
      duration: 0.2,
      stagger: {
        each: 0.02,
        yoyo: true,
        repeat: 1,
      },
      ease: "sine.inOut"
    });
  };

  const content = (
    <>
      <div className="flex">
        {children.toUpperCase().split("").map((char, i) => (
          <span 
            key={i} 
            ref={el => { if(el) charsRef.current[i] = el }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>
      <div
        ref={underlineRef}
        className="w-full h-[1px] bg-current mt-1 transition-opacity duration-100"
        style={{ transformOrigin: "left center", transform: "scaleX(1)" }}
      />
    </>
  );

  const sharedClasses = cn(
    "relative uppercase flex flex-col items-start group py-1 font-semibold text-base cursor-pointer font-neueplak text-inherit w-fit",
    className
  );

  if (href) {
    return (
      <Link 
        href={href} 
        target={target} 
        rel={rel} 
        className={sharedClasses}
        {...props}
        onMouseEnter={onMouseEnter}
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
      className={sharedClasses}
      {...props}
    >
      {content}
    </button>
  );
}
