import { bitanaImages } from "./portfolio/bitana.registry";
import { luminessImages } from "./portfolio/luminess.registry";
import { vorelpayImages } from "./portfolio/vorelpay.registry";
import { wavetradeacademyImages } from "./portfolio/wavetradeacademy.registry";

export const portfolioImages = {
  ...bitanaImages,
  ...luminessImages,
  ...vorelpayImages,
  ...wavetradeacademyImages,
} as const;
