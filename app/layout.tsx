import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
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

// Applies the saved theme before paint so there is no flash.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
