import React from 'react';
import DaText from '@/components/ui/typography/DaText';
import { Stack } from '@/components/layout';

interface TextBlockProps {
  title?: string;
  description?: string;
  className?: string;
}

export default function TextBlock({
  title = "Inviting, human-centric designs that connect",
  description = "Karat's request for an approachable, user-friendly design with a human touch was something we quickly got behind. Our aim was a refreshed design that spotlighted a balance of professionalism and serenity, mirroring Karat's ethos of a stress-free interview journey.",
  className,
}: TextBlockProps) {
  return (
    <div className={className} data-theme="light">
        <Stack gap="sm" className="max-w-2xl">
            <DaText variant="titleMd">
            {title}
            </DaText>
            <DaText variant="bodyMd" color="secondary">
            {description}
            </DaText>
        </Stack>
    </div>
  );
}
