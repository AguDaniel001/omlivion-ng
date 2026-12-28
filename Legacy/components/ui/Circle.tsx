"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils/utils";

interface CircleProps {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  strokeOpacity?: number;
  size?: string; // e.g. "130vh"
}

export const Circle = forwardRef<SVGCircleElement, CircleProps>(
  (
    {
      className,
      stroke = "#808080",
      strokeWidth = 0.1,
      fill = "transparent",
      strokeOpacity = 0.1,
      size,
    },
    ref
  ) => {
    return (
      <div 
        className={cn("pointer-events-none z-0 overflow-visible h-[130vh]", className)}
        style={size ? { height: size } : undefined}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-full w-auto"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            ref={ref}
            cx="50"
            cy="50"
            r="45"
            stroke={stroke}
            strokeWidth={strokeWidth}
            fill={fill}
            strokeOpacity={strokeOpacity}
          />
        </svg>
      </div>
    );
  }
);

Circle.displayName = "Circle";
