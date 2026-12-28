import React from 'react';
import DaSectionContainer from '@/components/layout/DaSectionContainer';
import { Grid, Inline, Stack } from '@/components/layout';
import DaText from '@/components/ui/typography/DaText';
import DaLink from '@/components/ui/links/DaLink';
import DaIcon, { type DaIconName } from '@/components/ui/icon/DaIcon';
import { LINK_REGISTRY } from '@/content/registry/links';

// 1. Define the type structure for our contact items
interface ContactItem {
  id: string;
  title: string;
  // Using an array of strings makes multi-line descriptions (like office addresses) 
  // clean and infinitely scalable without breaking the UI layout.
  description: string[]; 
  registryKey: string;
  icon?: DaIconName;
  iconRegistryKey?: string;
  iconLabel?: string;
}

// 2. Centralized configuration data matching your reference style
const CONTACT_INFOS: ContactItem[] = [
  {
    id: "lets-talk",
    title: "Let's Talk",
    description: ["Drop us a message on WhatsApp or give us a call."],
    registryKey: "phones.nigeria",
    icon: "whatsapp",
    iconRegistryKey: "phones.whatsapp",
    iconLabel: "Chat on WhatsApp",
  },
  {
    id: "say-hello",
    title: "Say Hello",
    description: ["Tell us a little about the project you have in mind."],
    registryKey: "emails.hello",
  },
  {
    id: "our-office",
    title: "Our Office",
    description: [...LINK_REGISTRY.offices.nigeria.lines],
    registryKey: "emails.hello",
  },
];

export default function ContactInfoSection() {
  return (
    <DaSectionContainer dataTheme="light" className="bg-bg-canvas py-section-lg md:py-section-md 2xl:py-section-lg">
      <div className="max-w-7xl mx-auto w-full relative">
        
        {/* 3. Clean Grid Container mapping the config data */}
        <Grid className="grid-cols-1 md:grid-cols-3 " gap="xl">
          {CONTACT_INFOS.map((item) => (
            <ContactInfoCard 
              key={item.id} 
              item={item} 
            />
          ))}
        </Grid>

      </div>
    </DaSectionContainer>
  );
}

{/* 4. Small, focused sub-component keeping the main loop readable */}
function ContactInfoCard({ item }: { item: ContactItem }) {
  return (
    <Stack gap="none" className="w-full max-w-[300px] h-full justify-between">
      <Stack gap="md">
        <DaText variant="titleMd">
          {item.title}
        </DaText>
        
        <Stack gap='none'  className="2xl:mt-space-1">
          {item.description.map((line, index) => (
            <DaText key={index} variant="bodyMd" color="secondary">
              {line}
            </DaText>
          ))}
        </Stack>
      </Stack>
      <Inline gap="sm" align="center">
        {item.icon && item.iconRegistryKey && (
          <>
            <DaLink
              registryKey={item.iconRegistryKey}
              unstyled
              className="shrink-0 text-text-brand transition-opacity duration-300 hover:opacity-80"
              aria-label={item.iconLabel}
            >
              <DaIcon name={item.icon} size="xl" />
            </DaLink>
            <span
              className="text-text-tertiary/60 select-none"
              aria-hidden="true"
            >
              |
            </span>
          </>
        )}
        <DaLink registryKey={item.registryKey} />
      </Inline>
    </Stack>
  );
}