import type { Metadata } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Deepanshu Jangid | Full Stack Developer & Founder, ONLINEAJAO',
  description:
    'Portfolio of Deepanshu Jangid — full stack developer, ML builder and founder of ONLINEAJAO, a Jaipur-based digital growth studio for web, apps, SEO and social media.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Deepanshu Jangid | Developer & Founder',
    description: 'Full stack developer and founder of ONLINEAJAO.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
