export type SiteLocale = 'en' | 'hinglish';

export interface GeoDetectionResult {
  countryCode: string | null;
  region: string | null;
  regionCode: string | null;
  city: string | null;
}

const CHHATTISGARH_CODES = new Set(['CT', 'CG', 'IN-CT', 'IN-CG']);

const CHHATTISGARH_CITIES = new Set([
  'raipur',
  'bhilai',
  'durg',
  'bilaspur',
  'korba',
  'raigarh',
  'ambikapur',
  'jagdalpur',
  'rajnandgaon',
  'dhamtari',
  'mahasamund',
  'kanker',
  'kawardha',
  'kabirdham',
  'janjgir',
  'champa',
  'jashpur',
  'koriya',
  'baikhunthpur',
  'baikunthpur',
  'surajpur',
  'balrampur',
  'mungeli',
  'bemetara',
  'balod',
  'baloda bazar',
  'gariaband',
  'kondagaon',
  'narayanpur',
  'bijapur',
  'sukma',
  'dantewada',
  'bastar',
  'chirmiri',
  'manendragarh',
  'bhatapara',
  'tilda',
  'naya raipur',
  'atal nagar',
]);

function normalize(value: string | null | undefined): string {
  return (value ?? '').trim().toLowerCase();
}

/**
 * Checks whether a detected geo location belongs to Chhattisgarh, India.
 * Handles ISO 3166-2:IN code (`CT` / `CG`), region spelling variants, and major CG cities.
 */
export function isChhattisgarhLocation(geo: GeoDetectionResult): boolean {
  const country = (geo.countryCode ?? '').trim().toUpperCase();
  if (country && country !== 'IN' && country !== 'IND' && country !== 'INDIA') {
    return false;
  }

  const regionCode = (geo.regionCode ?? '').trim().toUpperCase();
  if (regionCode && CHHATTISGARH_CODES.has(regionCode)) {
    return true;
  }

  const region = normalize(geo.region);
  if (
    region.includes('chhattisgarh') ||
    region.includes('chhatisgarh') ||
    region.includes('chattisgarh') ||
    region === 'cg' ||
    region === 'ct'
  ) {
    return true;
  }

  const city = normalize(geo.city);
  if (city && CHHATTISGARH_CITIES.has(city)) {
    return true;
  }

  return false;
}

/**
 * Reads geo location headers populated by common CDNs/hosting platforms
 * (Vercel, Cloudflare, Google App Engine / Cloud Run, generic reverse proxies).
 */
export function detectGeoFromHeaders(headers: Headers): GeoDetectionResult | null {
  const countryCode =
    headers.get('x-vercel-ip-country') ||
    headers.get('cf-ipcountry') ||
    headers.get('x-appengine-country') ||
    headers.get('x-country-code') ||
    null;

  const regionCode =
    headers.get('x-vercel-ip-country-region') ||
    headers.get('x-region-code') ||
    null;

  const region =
    headers.get('cf-region') ||
    headers.get('x-appengine-region') ||
    headers.get('x-region') ||
    headers.get('x-vercel-ip-country-region') ||
    null;

  const rawCity =
    headers.get('x-vercel-ip-city') ||
    headers.get('cf-ipcity') ||
    headers.get('x-appengine-city') ||
    headers.get('x-city') ||
    null;

  let city: string | null = rawCity;
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity);
    } catch {
      city = rawCity;
    }
  }

  if (!countryCode && !regionCode && !region && !city) {
    return null;
  }

  // Ignore Cloudflare placeholder country codes
  const normalizedCountry = countryCode?.trim().toUpperCase() ?? null;
  if (normalizedCountry === 'XX' || normalizedCountry === 'T1') {
    return null;
  }

  return {
    countryCode: normalizedCountry,
    regionCode: regionCode?.trim().toUpperCase() ?? null,
    region,
    city,
  };
}

/**
 * Returns true when an IP string looks like a routable public IPv4/IPv6 address.
 */
export function isPublicIp(ip: string | null | undefined): ip is string {
  if (!ip) return false;
  const trimmed = ip.trim().toLowerCase();
  if (!trimmed || trimmed === '::1' || trimmed === 'localhost') return false;
  if (trimmed.startsWith('127.')) return false;
  if (trimmed.startsWith('10.')) return false;
  if (trimmed.startsWith('192.168.')) return false;
  if (trimmed.startsWith('169.254.')) return false;
  if (trimmed.startsWith('fc') || trimmed.startsWith('fd') || trimmed.startsWith('fe80:')) {
    return false;
  }
  const match172 = trimmed.match(/^172\.(\d+)\./);
  if (match172) {
    const secondOctet = Number(match172[1]);
    if (secondOctet >= 16 && secondOctet <= 31) return false;
  }
  return /^[0-9a-f.:]+$/.test(trimmed);
}
