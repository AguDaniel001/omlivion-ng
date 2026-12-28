"use client";

import { useCallback, useEffect, useState } from "react";
import NavLogo from "./nav-logo";
import NavActions from "./nav-actions";
import NavOverlay from "./nav-overlay";
import { useThemeDetection } from "@/hooks/use-theme-detection";

/**
 * Port of the header/overlay shell from Legacy/app/app.tsx.
 * Keeps the original header, overlay artwork and theme inversion while the
 * links point at the landing page anchors.
 */
export default function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);
  const isLight = useThemeDetection();
  const isDarkElements = (isOpen && !isLight) || (!isOpen && isLight);

  // Move focus out of the overlay before it becomes aria-hidden/inert so
  // assistive technology never points at a hidden focused link.
  const closeOverlay = useCallback(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active.closest("#site-nav-overlay")) {
      active.blur();
    }
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOverlay();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeOverlay]);

  return (
    <>
      <header className="lx-header">
        <div className="lx-header__inner">
          <div
            className={`lx-header__logo${isOpen ? " is-hidden" : ""}`}
          >
            <NavLogo
              onClick={() => setIsOpen(false)}
              isDarkElements={isDarkElements}
            />
          </div>
          <NavActions
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            isDarkElements={isDarkElements}
          />
        </div>
      </header>

      <NavOverlay
        isOpen={isOpen}
        onClose={closeOverlay}
        isLightSection={isLight}
      />
    </>
  );
}
