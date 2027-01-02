import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import { SITE_CONFIG, SERVICES } from '@/lib/site-data';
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
  preload: false,
});

const SITE_URL = (
  process.env.APP_URL || 'https://truenetitsolution.com'
).replace(/\/$/, '');

const SEO_TITLE = 'TrueNet IT Solutions – Web, App, Software & Marketing';
const SEO_DESCRIPTION =
  'TrueNet IT Solutions builds websites, mobile apps, CRM/ERP software, SEO & Meta/Google Ads to grow ambitious businesses. Start your project today.';

export const viewport: Viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_TITLE,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SEO_DESCRIPTION,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.name, url: SITE_URL }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: 'Technology',
  keywords: [
    'TrueNet IT Solutions',
    'website development company',
    'web design agency India',
    'e-commerce website development',
    'custom website development',
    'WordPress development',
    'mobile app development',
    'Android app development',
    'iOS app development',
    'custom software development',
    'CRM software',
    'ERP software',
    'billing and inventory software',
    'digital marketing agency',
    'social media management',
    'Google Ads agency',
    'Meta Ads agency',
    'SEO services',
    'local SEO',
    'lead generation',
    'WhatsApp marketing',
    'Ambikapur IT company',
    'Chhattisgarh digital agency',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ['/opengraph-image'],
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.shortName,
      url: SITE_URL,
      logo: `${SITE_URL}/images/truenet-logo-badge.png`,
      image: `${SITE_URL}/images/truenet-logo-badge.png`,
      email: SITE_CONFIG.email,
      telephone: `+${SITE_CONFIG.whatsappNumber}`,
      description: SEO_DESCRIPTION,
      slogan: SITE_CONFIG.tagline,
      priceRange: '$$',
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      sameAs: SITE_CONFIG.socialLinks.map((link) => link.href),
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: `+${SITE_CONFIG.whatsappNumber}`,
        email: SITE_CONFIG.email,
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Digital & Software Services',
        itemListElement: SERVICES.map((service) => ({
          '@type': 'OfferCatalog',
          name: service.title,
          description: service.summary,
          itemListElement: service.deliverables.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item,
              serviceType: service.title,
            },
          })),
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_CONFIG.name,
      description: SEO_DESCRIPTION,
      inLanguage: 'en-IN',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}
