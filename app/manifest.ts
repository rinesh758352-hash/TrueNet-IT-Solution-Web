import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-data';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.shortName,
    description:
      'Websites, mobile apps, CRM/ERP software, SEO & Meta/Google Ads built to grow ambitious businesses.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#2563EB',
    lang: 'en',
    icons: [
      {
        src: '/images/truenet-logo-badge.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
