import { NextRequest, NextResponse } from 'next/server';
import {
  detectGeoFromHeaders,
  isChhattisgarhLocation,
  isPublicIp,
  type GeoDetectionResult,
  type SiteLocale,
} from '@/lib/geo';

export const dynamic = 'force-dynamic';

function extractClientIp(request: NextRequest): string | null {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (isPublicIp(cfIp)) return cfIp.trim();

  const realIp = request.headers.get('x-real-ip');
  if (isPublicIp(realIp)) return realIp.trim();

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const candidates = forwarded.split(',').map((part) => part.trim());
    for (const candidate of candidates) {
      if (isPublicIp(candidate)) return candidate;
    }
  }

  return null;
}

async function lookupGeoByIp(ip: string): Promise<GeoDetectionResult | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country_code,region,region_code,city`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      }
    );
    if (!res.ok) return null;

    const data = (await res.json()) as {
      success?: boolean;
      country_code?: string;
      region?: string;
      region_code?: string;
      city?: string;
    };

    if (!data.success) return null;

    return {
      countryCode: data.country_code ?? null,
      region: data.region ?? null,
      regionCode: data.region_code ?? null,
      city: data.city ?? null,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: NextRequest) {
  // 1. Prefer zero-latency hosting/CDN geo headers when available
  const headerGeo = detectGeoFromHeaders(request.headers);
  if (headerGeo && (headerGeo.region || headerGeo.regionCode || headerGeo.city || headerGeo.countryCode)) {
    const locale: SiteLocale = isChhattisgarhLocation(headerGeo)
      ? 'hinglish'
      : 'en';
    return NextResponse.json(
      {
        locale,
        source: 'header',
        region: headerGeo.region ?? headerGeo.regionCode ?? null,
        country: headerGeo.countryCode,
      },
      {
        headers: {
          'Cache-Control': 'private, max-age=3600',
        },
      }
    );
  }

  // 2. Fall back to lightweight IP lookup for hosts without geo headers
  const ip = extractClientIp(request);
  if (ip) {
    const ipGeo = await lookupGeoByIp(ip);
    if (ipGeo) {
      const locale: SiteLocale = isChhattisgarhLocation(ipGeo)
        ? 'hinglish'
        : 'en';
      return NextResponse.json(
        {
          locale,
          source: 'ip',
          region: ipGeo.region ?? ipGeo.regionCode ?? null,
          country: ipGeo.countryCode,
        },
        {
          headers: {
            'Cache-Control': 'private, max-age=3600',
          },
        }
      );
    }
  }

  // 3. Default safely to English (also matches localhost/private IPs & bots)
  return NextResponse.json(
    {
      locale: 'en' satisfies SiteLocale,
      source: 'default',
      region: null,
      country: null,
    },
    {
      headers: {
        'Cache-Control': 'private, max-age=300',
      },
    }
  );
}
