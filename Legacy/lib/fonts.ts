import { Montserrat } from 'next/font/google';
import localFont from 'next/font/local';

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-montserrat',
  display: 'optional',
  preload: true,
});

export const neuePlak = localFont({
  src: [
    { path: '../public/fonts/neueplak/NeuePlakText-Light.woff2', weight: '300', style: 'normal' },
    { path: '../public/fonts/neueplak/NeuePlakText-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../public/fonts/neueplak/NeuePlakText-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-neueplak',
  display: 'optional',
  preload: true,
});
