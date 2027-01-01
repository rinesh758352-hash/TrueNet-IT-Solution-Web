import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TrueNet IT Solutions — Your Digital Growth Partner',
  description:
    'A Swiss Modernist digital agency crafting high-performance websites, strategic marketing, and refined brand experiences for ambitious businesses.',
  keywords: [
    'TrueNet IT Solutions',
    'digital agency',
    'website design and development',
    'digital marketing',
    'social media management',
    'Google and Meta advertising',
    'lead generation',
    'branding and creative design',
  ],
  openGraph: {
    title: 'TrueNet IT Solutions — Your Digital Growth Partner',
    description:
      'From powerful websites to performance-driven marketing, we help ambitious businesses grow in the digital world.',
    url: 'https://truenetitsolution.com',
    siteName: 'TrueNet IT Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TrueNet IT Solutions — Your Digital Growth Partner',
    description:
      'From powerful websites to performance-driven marketing, we help ambitious businesses grow in the digital world.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-white text-[#111827] antialiased selection:bg-[#DBEAFE] selection:text-[#111827]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
