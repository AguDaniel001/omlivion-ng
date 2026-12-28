export enum AnimationCategory {
  ENTRANCE = 'ENTRANCE',
  SCROLL_REVEAL = 'SCROLL_REVEAL',
  PARALLAX = 'PARALLAX',
  INTERACTIVE = 'INTERACTIVE',
  NAV_OVERLAY = 'NAV_OVERLAY',
  NAV_LINK_HOVER = 'NAV_LINK_HOVER',
  HERO_ZOOM = 'HERO_ZOOM',
  UI_ELEMENTS = 'UI_ELEMENTS',
  SMOOTH_SCROLL = 'SMOOTH_SCROLL',
}

export type AnimationSettings = Record<AnimationCategory, boolean>;

export const DEFAULT_ANIMATION_SETTINGS: AnimationSettings = {
  [AnimationCategory.ENTRANCE]: true,
  [AnimationCategory.SCROLL_REVEAL]: true,
  [AnimationCategory.PARALLAX]: true,
  [AnimationCategory.INTERACTIVE]: true,
  [AnimationCategory.NAV_OVERLAY]: true,
  [AnimationCategory.NAV_LINK_HOVER]: true,
  [AnimationCategory.HERO_ZOOM]: true,
  [AnimationCategory.UI_ELEMENTS]: true,
  [AnimationCategory.SMOOTH_SCROLL]: true,
};

/**
 * Custom overrides for specific platforms or conditions.
 */
export const DEVICE_OVERRIDES: Partial<Record<'android' | 'ios' | 'mobile', Partial<AnimationSettings>>> = {
  android: {
    [AnimationCategory.PARALLAX]: false,
    [AnimationCategory.HERO_ZOOM]: false,
    [AnimationCategory.UI_ELEMENTS]: false,
  },
  mobile: {
    [AnimationCategory.PARALLAX]: false,
    [AnimationCategory.UI_ELEMENTS]: false,
    [AnimationCategory.SMOOTH_SCROLL]: false,
    [AnimationCategory.INTERACTIVE]: false,
    [AnimationCategory.NAV_LINK_HOVER]: false,
  },
  ios: {
    // [AnimationCategory.SCROLL_REVEAL]: false,
  }
};
