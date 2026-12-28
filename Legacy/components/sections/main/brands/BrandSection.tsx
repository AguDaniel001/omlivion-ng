"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { Section, Stack, Grid } from '@/components/layout';
import DaSectionHeader from '@/components/composite/DaSectionHeader';
import { useBrandSectionAnimation } from '@/hooks/useBrandSectionAnimation';
import { DaImage } from '@/components/ui/image/DaImage';
import { DaImageName } from '@/components/ui/image/daImage.registry';

interface BrandLogo {
  name: string;
  imageName: DaImageName;
}

const BRAND_LOGOS: BrandLogo[] = [
  { name: 'AIVC Global', imageName: 'brand-aivcglobal' },
  { name: 'Bitana', imageName: 'brand-bitana' },
  { name: 'Luminess', imageName: 'brand-luminess' },
  { name: 'Richsmile Surprises', imageName: 'brand-richsmilesurprises' },
  { name: 'Swita', imageName: 'brand-swita' },
  { name: 'Vorelpay', imageName: 'brand-vorelpay' },
  { name: 'Wave Trade Academy', imageName: 'brand-wavetradeacademy' },
  { name: 'Plotpilot', imageName: 'brand-plotpilot' },
];

export default function BrandSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);

  useBrandSectionAnimation({
    container: containerRef,
    header: headerRef,
    title: titleRef,
    logos: logosRef,
  });

  const headline = "Some of the brands we've worked with.";

  return (
    <div data-theme="light" ref={containerRef} className="w-full bg-bg-canvas">
      <Section padding="xl" container="default" className="md:py-section-lg 2xl:py-section-xl">
        <Stack gap="2xl" className="w-full md:gap-xl 2xl:gap-2xl">
          {/* Header Section */}
          <DaSectionHeader 
            headline={headline}
            headerRef={headerRef}
            titleRef={titleRef}
            align="center"
            maxW="800px"
          />

          {/* Grid Architecture */}
          <Grid 
            ref={logosRef}
            gap="xl"
            className="grid-cols-2 md:grid-cols-4 items-center justify-items-center"
          >
            {BRAND_LOGOS.map((brand) => (
              <div 
                key={brand.name} 
                className="logo-item w-full da-flex-center h-20 filter grayscale contrast-200 opacity-100 select-none cursor-pointer"
                aria-label={`${brand.name} logo`}
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, { 
                    filter: 'grayscale(0%) contrast(100%)', 
                    duration: 0.3, 
                    ease: "power2.out" 
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, { 
                    filter: 'grayscale(100%) contrast(200%)', 
                    duration: 0.3, 
                    ease: "power2.out" 
                  });
                }}
              >
                <div className="relative w-full h-full 2xl:max-w-[140px] 2xl:max-h-[50px] max-w-[120px] max-h-[45px]">
                  <DaImage
                    name={brand.imageName}
                    alt={`${brand.name} logo`}
                    fill
                    className="object-contain"
                    variant="thumbnail"
                  />
                </div>
              </div>
            ))}
          </Grid>
        </Stack>
      </Section>
    </div>
  );
}
