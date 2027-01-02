'use client';

import { useLanguage } from '@/components/LanguageProvider';
import type { TranslationBundle } from '@/lib/i18n';

export function ClientsEyebrowText() {
  const { t } = useLanguage();
  return <>{t.clients.eyebrow}</>;
}

type FooterKey = keyof TranslationBundle['footer'];

export function FooterText({ k }: { k: FooterKey }) {
  const { t } = useLanguage();
  return <>{t.footer[k]}</>;
}
