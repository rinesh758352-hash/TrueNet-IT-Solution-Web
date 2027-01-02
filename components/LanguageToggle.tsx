'use client';

import { Globe } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={`inline-flex items-center rounded-full border border-[#E5E7EB] bg-white/90 p-0.5 text-[11px] font-medium shadow-xs ${
        compact ? 'shrink-0' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#64748B]"
      >
        <Globe className="h-3.5 w-3.5" strokeWidth={1.8} />
      </span>
      <button
        type="button"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        className={`min-h-[28px] rounded-full px-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
          locale === 'en'
            ? 'bg-[#2563EB] text-white'
            : 'text-[#475569] hover:text-[#111827]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale('hinglish')}
        aria-pressed={locale === 'hinglish'}
        className={`min-h-[28px] rounded-full px-2.5 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
          locale === 'hinglish'
            ? 'bg-[#2563EB] text-white'
            : 'text-[#475569] hover:text-[#111827]'
        }`}
      >
        Hinglish
      </button>
    </div>
  );
}
