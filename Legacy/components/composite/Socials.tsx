"use client";

import React from 'react';
import { cn } from "@/lib/utils/utils";
import DaLink from "@/components/ui/links/DaLink";
import DaIcon, { DaIconName } from "@/components/ui/icon/DaIcon";

const socialIcons = [
  { name: "X", registryKey: "socials.x" },
  { name: "Instagram", registryKey: "socials.instagram" },
  { name: "LinkedIn", registryKey: "socials.linkedin" },
  { name: "Facebook", registryKey: "socials.facebook" },
];

interface SocialsProps {
  /** Additional classes for the container */
  className?: string;
  /** Classes for individual icons */
  iconClassName?: string;
  /** Size of the icons. Default is lg. */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

/**
 * A shared component for social media links.
 * Uses the minimal, high-end styling from NavOverlay.
 */
export default function Socials({ 
  className, 
  iconClassName,
  size = "lg" 
}: SocialsProps) {
  return (
    <div className={cn("flex gap-3", className)}>
      {socialIcons.map((social) => (
        <DaLink 
          key={social.name} 
          registryKey={social.registryKey}
          unstyled
          className={cn(
            "w-8 h-8 da-flex-center rounded-full transition-colors duration-500 opacity-100 hover:opacity-80 text-zinc-400", 
            iconClassName
          )}
          aria-label={social.name}
        >
          <DaIcon name={social.name.toLowerCase() as DaIconName} size={size} />
        </DaLink>
      ))}
    </div>
  );
}
