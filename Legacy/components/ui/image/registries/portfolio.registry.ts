import { bitanaImages } from "./portfolio/bitana.registry";
import { luminessImages } from "./portfolio/luminess.registry";
import { vorelpayImages } from "./portfolio/vorelpay.registry";
import { wavetradeacademyImages } from "./portfolio/wavetradeacademy.registry";
import { aivcglobalImages } from "./portfolio/aivcglobal.registry";
import { plotpilotImages } from "./portfolio/plotpilot.registry";
import { richsmilesurprisesImages } from "./portfolio/richsmilesurprises.registry";

export const portfolioImages = {
  ...bitanaImages,
  ...luminessImages,
  ...vorelpayImages,
  ...wavetradeacademyImages,
  ...aivcglobalImages,
  ...plotpilotImages,
  ...richsmilesurprisesImages,
} as const;
