'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { SiteLocale } from '@/lib/geo';
import {
  getTranslations,
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  type TranslationBundle,
} from '@/lib/i18n';

type LanguageContextValue = {
  locale: SiteLocale;
  setLocale: (next: SiteLocale) => void;
  t: TranslationBundle;
  detectedRegion: string | null;
};

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: getTranslations('en'),
  detectedRegion: null,
});

const GEO_CACHE_KEY = 'truenet_geo_locale_v1';

function parseLocale(value: string | null | undefined): SiteLocale | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'hinglish' || normalized === 'hi' || normalized === 'cg') {
    return 'hinglish';
  }
  if (normalized === 'en' || normalized === 'english') {
    return 'en';
  }
  return null;
}

function persistPreference(locale: SiteLocale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  try {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start with English for SSR/hydration safety and SEO stability
  const [locale, setLocaleState] = useState<SiteLocale>('en');
  const [detectedRegion, setDetectedRegion] = useState<string | null>(null);

  const setLocale = useCallback((next: SiteLocale) => {
    setLocaleState(next);
    persistPreference(next);
  }, []);

  // Sync <html lang> cleanly whenever active locale changes
  useEffect(() => {
    document.documentElement.lang = locale === 'hinglish' ? 'hi-Latn' : 'en';
  }, [locale]);

  useEffect(() => {
    let cancelled = false;

    const applyResolvedLocale = (next: SiteLocale, region: string | null = null) => {
      if (cancelled) return;
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        setLocaleState(next);
        if (region) setDetectedRegion(region);
      });
    };

    // Priority 1: Explicit query param (?lang=hinglish or ?lang=en) for easy testing/sharing
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLocale = parseLocale(params.get('lang'));
      if (queryLocale) {
        persistPreference(queryLocale);
        applyResolvedLocale(queryLocale);
        return () => {
          cancelled = true;
        };
      }
    } catch {
      // Ignore malformed query string
    }

    // Priority 2: User's saved manual language preference
    try {
      const saved = parseLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
      if (saved) {
        applyResolvedLocale(saved);
        return () => {
          cancelled = true;
        };
      }
    } catch {
      // Ignore storage access errors
    }

    // Priority 3: Cached geo result for the current browser session
    try {
      const cachedRaw = window.sessionStorage.getItem(GEO_CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as {
          locale?: string;
          region?: string | null;
        };
        const cachedLocale = parseLocale(parsed.locale);
        if (cachedLocale) {
          applyResolvedLocale(cachedLocale, parsed.region ?? null);
          return () => {
            cancelled = true;
          };
        }
      }
    } catch {
      // Ignore invalid cached entry
    }

    // Priority 4: Deferred client-side geo check (keeps page static & fast for SEO/CWV)
    const runGeoCheck = () => {
      fetch('/api/geo-language', { method: 'GET', cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { locale?: string; region?: string | null } | null) => {
          if (cancelled || !data) return;
          const resolved = parseLocale(data.locale) ?? 'en';
          const region = data.region ?? null;
          try {
            window.sessionStorage.setItem(
              GEO_CACHE_KEY,
              JSON.stringify({ locale: resolved, region })
            );
          } catch {
            // Ignore sessionStorage errors
          }
          setLocaleState(resolved);
          if (region) setDetectedRegion(region);
        })
        .catch(() => {
          // Keep English default silently if lookup fails
        });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(runGeoCheck, { timeout: 1200 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(runGeoCheck, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: getTranslations(locale),
      detectedRegion,
    }),
    [locale, setLocale, detectedRegion]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
