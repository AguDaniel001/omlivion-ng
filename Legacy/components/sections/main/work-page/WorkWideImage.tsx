import React from 'react';
import type { DaImageName } from '@/components/ui/image/daImage.registry';
import { DaImage } from '@/components/ui/image/DaImage';

interface WorkWideImageProps {
  imageName: DaImageName;
  alt?: string;
}

export default function WorkWideImage({ imageName, alt }: WorkWideImageProps) {
  return (
    <div data-theme="light" className="w-full !p-0 overflow-hidden">
      <DaImage
        name={imageName}
        alt={alt}
        variant="full"
        className="block w-full h-auto"
      />
    </div>
  );
}
