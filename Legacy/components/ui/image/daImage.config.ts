/**
 * DaImage.config.ts
 */

export const IMAGE_VARIANTS = {
  thumbnail: {
    sizes: "150px",
    quality: 60,
  },

  card: {
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
    quality: 85,
  },

  hero: {
    sizes: "(max-width: 1024px) 100vw, 50vw",
    quality: 100,
  },

  full: {
    sizes: "100vw",
    quality: 75,
  },
} as const

export type DaImageVariant =
  keyof typeof IMAGE_VARIANTS