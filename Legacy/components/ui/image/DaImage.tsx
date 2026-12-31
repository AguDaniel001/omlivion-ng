import Image from "next/image"
import { forwardRef } from "react"

import { IMAGE_MAP } from "./daImage.registry"
import { IMAGE_VARIANTS } from "./daImage.config"

import type { DaImageProps } from "./daImage.types"

export const DaImage = forwardRef<HTMLImageElement, DaImageProps>(({
  name,
  variant = "card",
  alt,
  className,
  style,
  priority,
  fill,
}, ref) => {
  const image = IMAGE_MAP[name]

  if (!image) {
    console.warn(`[DaImage] Unknown image "${name}"`);
    return null;
  }

  const config = IMAGE_VARIANTS[variant]

  return (
    <Image
      ref={ref}
      src={image.src}
      alt={alt ?? image.alt}
      title={image.title}
      width={fill ? undefined : image.width}
      height={fill ? undefined : image.height}
      quality={"quality" in image ? image.quality : config.quality}
      sizes={config.sizes}
      priority={priority ?? ("priority" in image ? image.priority : false)}
      fill={fill}
      className={className}
      style={style}
    />
  )
})

DaImage.displayName = "DaImage"