import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Privacy Policy | Movella Notes | Movellatech (Private) Limited',
  description:
    'Privacy policy for Movella Notes, an Android notes app by Movellatech (Private) Limited.',
  openGraph: {
    title: 'Privacy Policy | Movella Notes | Movellatech (Private) Limited',
    description:
      'Privacy policy for Movella Notes, an Android notes app by Movellatech (Private) Limited.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Movella Notes | Movellatech (Private) Limited',
    description:
      'Privacy policy for Movella Notes, an Android notes app by Movellatech (Private) Limited.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
