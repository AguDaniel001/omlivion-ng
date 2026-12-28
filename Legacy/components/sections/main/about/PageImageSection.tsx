"use client";

import { useRef } from "react";
import { DaImage } from "@/components/ui/image/DaImage";
import { DaImageName, IMAGE_MAP } from "@/components/ui/image/daImage.registry";
import { usePageImageAnimation } from "@/hooks/usePageImageAnimation";

interface PageImageSectionProps {
  imageName: DaImageName;
}

export default function PageImageSection({ imageName }: PageImageSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  usePageImageAnimation({
    container: containerRef,
    mask: maskRef,
    image: imageRef,
  });

  const imageInfo = IMAGE_MAP[imageName];
  const aspectRatio = imageInfo ? imageInfo.width / imageInfo.height : 16 / 9;

  return (
    <section 
      data-theme="light" 
      ref={containerRef} 
      style={{ aspectRatio: `auto ${aspectRatio}` }}
      className="relative h-auto md:h-[120vh] w-full overflow-hidden bg-white md:aspect-auto"
    >
      <div 
        ref={maskRef} 
        className="relative h-full w-full overflow-hidden md:[mask-image:linear-gradient(to_right,transparent_calc(var(--mask-percent,0)*1%),black_calc(var(--mask-percent,0)*1%))] md:[WebkitMaskImage:linear-gradient(to_right,transparent_calc(var(--mask-percent,0)*1%),black_calc(var(--mask-percent,0)*1%))]"
      >
        <div className="relative h-full md:h-[115%] w-full">
          <DaImage
            ref={imageRef}
            name={imageName}
            fill
            className="object-cover object-top"
            variant="full"
            priority
          />
        </div>
      </div>
    </section>
  );
}
