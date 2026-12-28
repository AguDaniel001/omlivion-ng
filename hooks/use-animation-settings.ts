"use client";

import { useCallback } from "react";
import {
  isAnimationCategoryEnabled,
  type AnimationCategory,
} from "@/lib/animation-settings";

export function useAnimationSettings() {
  const isEnabled = useCallback(
    (category: AnimationCategory) => isAnimationCategoryEnabled(category),
    [],
  );

  return { isEnabled };
}
