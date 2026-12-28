"use client";

import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';

type MotionGraphicProps = {
  src: string; // e.g. '/assets/lottie/motion-1.json'
  className?: string;
  width?: number | string;
  height?: number | string;
  loop?: boolean;
  autoplay?: boolean;
};

const cache = new Map<string, object>();

export default function MotionGraphic({
  src,
  className,
  width,
  height,
  loop = true,
  autoplay = true,
}: MotionGraphicProps) {
  const [data, setData] = useState<object | null>(null);

  useEffect(() => {
    let mounted = true;
    const cached = cache.get(src);
    if (cached) {
      setData(cached);
      return;
    }

    fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch ${src}`);
        return res.json();
      })
      .then((json: object) => {
        cache.set(src, json);
        if (mounted) setData(json);
      })
      .catch((err) => {
        // silent fallback — render nothing if load fails
         
        console.error('MotionGraphic failed to load', src, err);
      });

    return () => {
      mounted = false;
    };
  }, [src]);

  if (!data) return <div className={className} style={width || height ? { width, height } : undefined} />;

  return (
    <div className={className} style={width || height ? { width, height } : undefined}>
      <Lottie animationData={data} loop={loop} autoplay={autoplay} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
