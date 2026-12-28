import { WorkConfig } from "./types";
import { luminessConfig } from "./luminess";
import { vorelpayConfig } from "./vorelpay";
import { bitanaConfig } from "./bitana";
import { wavetradeacademyConfig } from "./wavetradeacademy";

export const WORK_CONFIG: Record<string, WorkConfig> = {
  wavetradeacademy: wavetradeacademyConfig,
  bitana: bitanaConfig,
  vorelpay: vorelpayConfig,
  luminess: luminessConfig,
};

export type { WorkConfig, WorkHeroConfig, WorkContentConfig, RelatedProject, TextBlock } from "./types";
