"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

interface UnderlineButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * Port of Legacy UnderlineButton: the underline collapses from the right,
 * redraws from the left, and the characters hop individually on hover.
 */
export default function UnderlineButton({
  href,
  children,
  className = "",
  onClick,
}: UnderlineButtonProps) {
  const charsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const { isEnabled } = useAnimationSettings();

  const label = typeof children === "string" ? children : "";

  const animateUnderlineCycle = () => {
    const underline = underlineRef.current;
    if (!underline) return;

    const uiEnabled = isEnabled("uiElements");
    gsap.killTweensOf(underline);

    gsap
      .timeline({ overwrite: true })
      .set(underline, { transformOrigin: "right center" })
      .to(underline, {
        scaleX: 0,
        duration: uiEnabled ? 0.22 : 0,
        ease: "power2.in",
      })
      .set(underline, { transformOrigin: "left center" })
      .to(underline, {
        scaleX: 1,
        duration: uiEnabled ? 0.26 : 0,
        ease: "power2.out",
      });
  };

  const onMouseEnter = () => {
    animateUnderlineCycle();

    if (!isEnabled("uiElements")) return;
    const chars = charsRef.current.filter(
      (char): char is HTMLSpanElement => Boolean(char),
    );

    gsap.to(chars, {
      y: -7,
      duration: 0.2,
      stagger: {
        each: 0.02,
        yoyo: true,
        repeat: 1,
      },
      ease: "sine.inOut",
    });
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`lx-underline-button ${className}`.trim()}
    >
      <span className="lx-underline-button__chars" aria-hidden="true">
        {label.toUpperCase().split("").map((char, index) => (
          <span
            key={index}
            ref={(el) => {
              charsRef.current[index] = el;
            }}
            className="lx-underline-button__char"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span className="lx-underline-button__label">{children}</span>
      <span
        ref={underlineRef}
        className="lx-underline-button__line"
        aria-hidden="true"
      />
    </Link>
  );
}
