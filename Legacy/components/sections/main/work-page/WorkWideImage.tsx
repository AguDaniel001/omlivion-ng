import React from 'react';
import { IMAGE_MAP, type DaImageName } from '@/components/ui/image/daImage.registry';

interface WorkWideImageProps {
  imageName: DaImageName;
  alt?: string;
}

export default function WorkWideImage({ imageName, alt }: WorkWideImageProps) {
  const image = IMAGE_MAP[imageName];

  return (
    <div data-theme="light" className="w-full !p-0 overflow-hidden">
      <img
        src={image.src}
        alt={alt ?? image.alt}
        className="w-full h-auto"
        loading="lazy"
      />
    </div>
  );
}
