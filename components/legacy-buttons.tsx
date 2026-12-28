"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

interface CirclePlusButtonProps {
  href: string;
  children: string;
  className?: string;
  onClick?: () => void;
}

/**
 * Port of Legacy CirclePlusButton: a rounded CTA with a same-height circle
 * that stretches across the whole button on hover, then settles around the plus.
 */
export function CirclePlusButton({
  href,
  children,
  className = "",
  onClick,
}: CirclePlusButtonProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLAnchorElement>(null);
  const { isEnabled } = useAnimationSettings();

  useLayoutEffect(() => {
    if (!circleRef.current || !containerRef.current) return;

    const updatePos = () => {
      if (!circleRef.current || !containerRef.current) return;
      const height = containerRef.current.offsetHeight;
      gsap.set(circleRef.current, { width: height, x: 0 });
    };

    updatePos();
    window.addEventListener("resize", updatePos);
    return () => window.removeEventListener("resize", updatePos);
  }, []);

  const onMouseEnter = () => {
    if (!circleRef.current || !containerRef.current) return;
    const height = containerRef.current.offsetHeight;
    const width = containerRef.current.offsetWidth;
    const uiEnabled = isEnabled("uiElements");

    gsap
      .timeline({ overwrite: "auto" })
      .to(circleRef.current, {
        width,
        x: 0,
        duration: uiEnabled ? 0.3 : 0,
        ease: "power2.inOut",
      })
      .to(circleRef.current, {
        width: height,
        x: width - height,
        duration: uiEnabled ? 0.3 : 0,
        ease: "power2.inOut",
      });
  };

  const onMouseLeave = () => {
    if (!circleRef.current || !containerRef.current) return;
    const height = containerRef.current.offsetHeight;
    const width = containerRef.current.offsetWidth;
    const uiEnabled = isEnabled("uiElements");

    gsap
      .timeline({ overwrite: "auto" })
      .to(circleRef.current, {
        width,
        x: 0,
        duration: uiEnabled ? 0.45 : 0,
        ease: "power2.inOut",
      })
      .to(circleRef.current, {
        width: height,
        x: 0,
        duration: uiEnabled ? 0.45 : 0,
        ease: "power2.inOut",
      });
  };

  return (
    <Link
      ref={containerRef}
      href={href}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`lx-circle-plus ${className}`.trim()}
    >
      <span ref={circleRef} className="lx-circle-plus__bg" aria-hidden="true" />
      <span className="lx-circle-plus__label">{children.toUpperCase()}</span>
      <span className="lx-circle-plus__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </span>
    </Link>
  );
}
