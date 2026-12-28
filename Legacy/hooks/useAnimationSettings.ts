"use client";

import { useMemo, useCallback } from 'react';
import { 
  AnimationCategory, 
  AnimationSettings, 
  DEFAULT_ANIMATION_SETTINGS, 
  DEVICE_OVERRIDES 
} from '@/lib/gsap/config';
import { getDeviceType } from '@/lib/utils/device';

/**
 * Hook to determine which animation categories are enabled based on device and platform.
 */
export function useAnimationSettings() {
  const settings = useMemo(() => {
    const { isAndroid, isIOS, isMobile } = getDeviceType();

    // Start with default settings
    const currentSettings: AnimationSettings = { ...DEFAULT_ANIMATION_SETTINGS };

    // Apply mobile overrides
    if (isMobile && DEVICE_OVERRIDES.mobile) {
      Object.assign(currentSettings, DEVICE_OVERRIDES.mobile);
    }

    // Apply platform-specific overrides
    if (isAndroid && DEVICE_OVERRIDES.android) {
      Object.assign(currentSettings, DEVICE_OVERRIDES.android);
    }

    if (isIOS && DEVICE_OVERRIDES.ios) {
      Object.assign(currentSettings, DEVICE_OVERRIDES.ios);
    }

    return currentSettings;
  }, []);

  /**
   * Helper to check if a specific category is enabled.
   */
  const isEnabled = useCallback((category: AnimationCategory) => settings[category], [settings]);

  return { settings, isEnabled };
}
