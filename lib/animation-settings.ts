"use client";

export type AnimationCategory =
  | "entrance"
  | "parallax"
  | "interactive"
  | "navOverlay"
  | "navLinkHover"
  | "uiElements";

export interface DeviceType {
  isAndroid: boolean;
  isIOS: boolean;
  isMobile: boolean;
}

export function getDeviceType(): DeviceType {
  if (typeof navigator === "undefined") {
    return { isAndroid: false, isIOS: false, isMobile: false };
  }

  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isMobile = isAndroid || isIOS || /Mobi/i.test(ua);

  return { isAndroid, isIOS, isMobile };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Mirrors the legacy animation settings: mobile devices lose parallax,
 * magnetic hover interactions and link-hover motion, while reduced-motion
 * users get the instant, non-animated version of every sequence.
 */
export function isAnimationCategoryEnabled(category: AnimationCategory): boolean {
  if (prefersReducedMotion()) return false;

  const { isMobile } = getDeviceType();
  if (!isMobile) return true;

  // Legacy mobile overrides: parallax, magnetic interactions, nav link hover
  // and UI-element animations are disabled, while entrance/overlay stay on.
  if (
    category === "parallax" ||
    category === "interactive" ||
    category === "navLinkHover" ||
    category === "uiElements"
  ) {
    return false;
  }

  return true;
}
