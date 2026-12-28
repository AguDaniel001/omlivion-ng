"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);

  // Legacy custom eases (Legacy/lib/gsap/animations.ts) plus ease-4 used by the overlay.
  CustomEase.create("custom-1", "0.475, 0.425, 0, 0.995");
  CustomEase.create("custom-2", "0.835, -0.005, 0.06, 1");
  CustomEase.create("custom-3", "0.19, 1, 0.22, 1");
  CustomEase.create("custom-4", "0.63, 0.03, 0.21, 1");
  CustomEase.create("custom-expo", "0.16, 1, 0.3, 1");
  CustomEase.create("ease-4", "0.19, 1, 0.22, 1");
}

export { gsap, ScrollTrigger, CustomEase };
