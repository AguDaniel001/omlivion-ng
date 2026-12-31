import { WorkConfig } from "./types";
import { luminessConfig } from "./luminess";
import { vorelpayConfig } from "./vorelpay";
import { bitanaConfig } from "./bitana";
import { wavetradeacademyConfig } from "./wavetradeacademy";
import { aivcglobalConfig } from "./aivcglobal";
import { plotpilotConfig } from "./plotpilot";
import { richsmilesurprisesConfig } from "./richsmilesurprises";

export const WORK_CONFIG: Record<string, WorkConfig> = {
  wavetradeacademy: wavetradeacademyConfig,
  bitana: bitanaConfig,
  vorelpay: vorelpayConfig,
  luminess: luminessConfig,
  "aivc-global": aivcglobalConfig,
  "plot-pilot": plotpilotConfig,
  "richsmile-surprises": richsmilesurprisesConfig,
};

export type { WorkConfig, WorkHeroConfig, WorkContentConfig, RelatedProject, TextBlock } from "./types";
