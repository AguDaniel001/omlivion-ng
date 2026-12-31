"use client";

import React, { useState } from 'react';
import { Section } from '@/components/layout';

interface WorkVideoSectionProps {
  videoSrc?: string;
}

export default function WorkVideoSection({ videoSrc }: WorkVideoSectionProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Section data-theme="light" padding="lg" container="none">
      <div className="w-full max-w-[1200px] mx-auto relative aspect-video overflow-hidden bg-gray-100">
        {(!videoSrc || !loaded) && (
          <div aria-hidden="true" className="absolute inset-0 animate-pulse">
            <div className="w-full h-full bg-gray-200" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 flex items-center justify-center bg-black/50 rounded-full">
                <svg
                  className="translate-x-0.5"
                  width="22"
                  height="26"
                  viewBox="0 0 22 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0L22 13L0 26V0Z" fill="white" />
                </svg>
              </div>
            </div>
          </div>
        )}
        {videoSrc ? (
          <video
            src={videoSrc}
            className={`w-full h-full object-contain transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setLoaded(true)}
          />
        ) : null}
      </div>
    </Section>
  );
}