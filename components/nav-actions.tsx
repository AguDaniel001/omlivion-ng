"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import UnderlineButton from "./underline-button";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

interface NavActionsProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isDarkElements: boolean;
}

/**
 * Port of Legacy NavActions: underlined "let's talk" link plus the magnetic
 * hamburger button that morphs into an X while the overlay is open.
 */
export default function NavActions({
  isOpen,
  setIsOpen,
  isDarkElements,
}: NavActionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const hasAnimatedIn = useRef(false);
  const { isEnabled } = useAnimationSettings();

  const handleMagnet = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnabled("interactive")) return;
    const btn = hamburgerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);

    gsap.to(btn, {
      x: x * 1.5,
      y: y * 1.5,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const resetMagnet = () => {
    if (!isEnabled("interactive")) return;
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
      const isEntranceEnabled = isEnabled("entrance");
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
        overwrite: "auto",
      });
    }, containerRef);
    return () => ctx.revert();
  }, [isDarkElements]);

  return (
    <div ref={containerRef} className="lx-nav-actions">
      <div className="lx-nav-actions__talk">
        <UnderlineButton
          href="/#contact"
          onClick={() => setIsOpen(false)}
        >
          let&apos;s talk
        </UnderlineButton>
      </div>

      <div
        className="lx-nav-actions__magnet"
        onMouseMove={handleMagnet}
        onMouseLeave={resetMagnet}
      >
        <button
          ref={hamburgerRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          data-magnetic="true"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="site-nav-overlay"
          className={`lx-burger${isDarkElements ? " lx-burger--dark" : ""}`}
        >
          <span className="lx-burger__bars">
            <span
              className={`lx-burger__bar${isOpen ? " lx-burger__bar--top-open" : ""}`}
            />
            <span
              className={`lx-burger__bar lx-burger__bar--middle${isOpen ? " lx-burger__bar--middle-open" : ""}`}
            />
            <span
              className={`lx-burger__bar${isOpen ? " lx-burger__bar--bottom-open" : ""}`}
            />
          </span>
        </button>
      </div>
    </div>
  );
}
