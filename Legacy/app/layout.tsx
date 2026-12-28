import type { Metadata } from 'next';
import './globals.css';
import './app.css';
import AppShell from './app';
import { montserrat, neuePlak } from '@/lib/fonts';

export const metadata: Metadata = {
  metadataBase: new URL('https://omlivion.com'),
  title: {
    default: 'Omlivion',
    template: '%s | Omlivion',
  },
  description: 'Creative branding, website design, and digital experiences for modern businesses.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${neuePlak.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
