/**
 * Utility to detect the current device platform and characteristics.
 */

export const isBrowser = typeof window !== 'undefined';

export const getDeviceType = () => {
  if (!isBrowser) return { isAndroid: false, isIOS: false, isMobile: false };

  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isMobile = isAndroid || isIOS || /Mobi/i.test(ua);

  return { isAndroid, isIOS, isMobile };
};
