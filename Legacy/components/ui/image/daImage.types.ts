import type { DaImageName } from "./daImage.registry"
import type { DaImageVariant } from "./daImage.config"

export interface DaImageProps {
  name: DaImageName

  variant?: DaImageVariant

  alt?: string

  className?: string

  style?: React.CSSProperties

  priority?: boolean

  title?: string

  fill?: boolean
}