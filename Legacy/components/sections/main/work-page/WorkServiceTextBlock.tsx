import React from 'react';
import Link from 'next/link';
import { Stack } from '@/components/layout';
import DaText from '@/components/ui/typography/DaText';

interface WorkServiceTextBlockProps {
  services: string;
  roles: string[];
  className?: string;
}

const SERVICE_LINKS: Record<string, string> = {
  'Website Design': '/website-design',
  'Responsive Web Design': '/responsive-web-design',
  'Responsive Development': '/website-development',
  'UI/UX': '/ui-ux-design',
  'UI/UX Design': '/ui-ux-design',
  'Development': '/website-development',
  'Web Development': '/website-development',
  'Brand Identity': '/corporate-identity',
  'Brand Strategy': '/corporate-identity',
  'Brand Discovery': '/research-discovery',
  'Digital Strategy': '/content-strategy',
  'Content Creation': '/content-strategy',
  'Content Strategy': '/content-strategy',
  'Performance Optimization': '/website-development',
  'Conversion Optimization': '/ui-ux-design',
  'Security & Compliance': '/website-development',
};

export default function WorkServiceTextBlock({
  services,
  roles,
  className,
}: WorkServiceTextBlockProps) {
  const serviceItems = services.split(', ').map((s) => s.trim()).filter(Boolean);

  return (
    <div className={className}>
      <Stack gap="sm" className=" mb-6 lg:mb-8 2xl:mb-15">
        <DaText variant="overlineSm">
          Service
        </DaText>
        <Stack as="ul" gap="sm">
          {serviceItems.map((service, i) => {
            const href = SERVICE_LINKS[service];
            return href ? (
              <li key={i}>
                <Link
                  href={href}
                  className="group flex flex-col items-start max-w-sm"
                >
                  <DaText variant="bodyMd" color="secondary" size="base" leading="loose" className="underline decoration-text-muted underline-offset-3 decoration-1">
                    {service}
                  </DaText>
                </Link>
              </li>
            ) : (
              <li key={i}>
                <DaText variant="bodyMd" color="secondary" size="base" leading="loose" className="max-w-sm">
                  {service}
                </DaText>
              </li>
            );
          })}
        </Stack>
      </Stack>
      <Stack gap="sm">
        <DaText variant="overlineSm">
          Role
        </DaText>
        <Stack as="ul" className='!gap-2'>
          {roles.map((role, i) => (
            <DaText key={i} variant="bodyMd" color="secondary" size="base" as="li">
              {role}
            </DaText>
          ))}
        </Stack>
      </Stack>
    </div>
  );
}
