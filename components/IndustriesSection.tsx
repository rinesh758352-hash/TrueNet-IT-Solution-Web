'use client';

import { motion } from 'motion/react';
import {
  Building2,
  Compass,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { INDUSTRIES } from '@/lib/site-data';
import { useLanguage } from '@/components/LanguageProvider';

const ICON_MAP = {
  heartPulse: HeartPulse,
  compass: Compass,
  shoppingBag: ShoppingBag,
  graduationCap: GraduationCap,
  building2: Building2,
  store: Store,
};

export default function IndustriesSection() {
  const { t } = useLanguage();
  return (
    <section id="industries" className="bg-[#F5F7FA] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl border-b border-[#E5E7EB] pb-10 text-center">
          <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
            {t.industries.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
            {t.industries.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#475569]">
            {t.industries.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {INDUSTRIES.map((industry, idx) => {
            const IconComponent = ICON_MAP[industry.iconKey];
            const tIndustry = t.industries.items[idx] ?? industry;
            return (
              <motion.div
                key={industry.title}
                initial={{ y: 12 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-3xl border border-[#E5E7EB] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-[0_16px_40px_-24px_rgba(37,99,235,0.2)] lg:p-8"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DBEAFE]/60 text-[#2563EB] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                  <IconComponent className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-[#111827]">
                  {tIndustry.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#64748B]">
                  {tIndustry.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
