'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  Globe,
  Megaphone,
  Smartphone,
  X,
  Check,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '@/lib/site-data';
import { useLanguage } from '@/components/LanguageProvider';

const ICON_MAP = {
  globe: Globe,
  smartphone: Smartphone,
  code2: Code2,
  megaphone: Megaphone,
};

type ServicesSectionProps = {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
};

export default function ServicesSection({
  onSelectServiceForInquiry,
}: ServicesSectionProps) {
  const { t } = useLanguage();
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const activeLocalized = activeService
    ? t.services.items[activeService.id as keyof typeof t.services.items]
    : null;

  useEffect(() => {
    if (!activeService) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeService]);

  return (
    <section
      id="services"
      className="bg-[#F5F7FA] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl border-b border-[#E5E7EB] pb-10 text-center">
          <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
            {t.services.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
            {t.services.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#475569]">
            {t.services.subtitle}
          </p>
        </div>

        {/* Clean 2x2 Architectural Service Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-7">
          {SERVICES.map((service, idx) => {
            const IconComponent = ICON_MAP[service.iconKey];
            const localized =
              t.services.items[service.id as keyof typeof t.services.items] ??
              service;
            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveService(service)}
                className="group flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-7 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/35 hover:shadow-[0_20px_48px_-24px_rgba(37,99,235,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 lg:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DBEAFE]/65 text-[#2563EB] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                      <IconComponent className="h-5 w-5" strokeWidth={1.85} />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#64748B]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-semibold tracking-[-0.02em] text-[#111827] sm:text-2xl">
                    {localized.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-[1.68] text-[#64748B] sm:text-[15px]">
                    {localized.summary}
                  </p>

                  {/* 6 included sub-services */}
                  <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 border-t border-[#F1F5F9] pt-5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-[#334155]"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                          strokeWidth={2.2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#F5F7FA] pt-5">
                  <span className="text-xs font-medium text-[#64748B] transition-colors group-hover:text-[#111827]">
                    {t.services.exploreCta}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] text-[#111827] transition-all duration-200 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/35 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-[0_32px_80px_-24px_rgba(17,24,39,0.22)] sm:p-10"
            >
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setActiveService(null)}
                className="absolute top-6 right-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs tabular-nums text-[#2563EB]">
                {t.services.modalLabel} {activeService.index}
              </p>
              <h3
                id="service-modal-title"
                className="mt-2 pr-12 font-display text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl"
              >
                {activeLocalized?.title ?? activeService.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.7] text-[#64748B] sm:text-[15px]">
                {activeLocalized?.description ?? activeService.description}
              </p>

              <div className="mt-7 border-t border-[#E5E7EB] pt-6">
                <p className="text-xs font-semibold text-[#111827]">
                  {t.services.modalDeliverables}
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#111827]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-xs text-[#64748B]">
                {t.services.modalIdealFor}{' '}
                {activeLocalized?.idealFor ?? activeService.idealFor}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title;
                    setActiveService(null);
                    onSelectServiceForInquiry(title);
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full liquid-glass-btn-primary px-6 py-2.5 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  {t.services.modalRequestCta}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full liquid-glass-btn-secondary px-6 py-2.5 text-sm font-medium text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {t.services.modalClose}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
