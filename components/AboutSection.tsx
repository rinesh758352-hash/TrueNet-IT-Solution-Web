'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { STRENGTHS } from '@/lib/site-data';
import { useLanguage } from '@/components/LanguageProvider';

export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <section id="about" className="bg-[#F5F7FA] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto mb-14 max-w-2xl border-b border-[#E5E7EB] pb-10 text-center">
          <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
            {t.about.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
            {t.about.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.7] text-[#475569]">
            {t.about.subtitle}
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Studio Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-[#E5E7EB] bg-white">
              <Image
                src="/images/truenet_team_studio_1798713291432.jpg"
                alt="TrueNet IT Solutions design and development team reviewing a website wireframe and sketching layouts in natural daylight"
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 40vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Hairline-Divided Strengths List */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#E5E7EB]">
              {STRENGTHS.map((strength, idx) => {
                const tStrength = t.about.strengths[idx] ?? strength;
                return (
                  <motion.div
                    key={strength.index}
                    initial={{ y: 12 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group grid gap-4 border-b border-[#E5E7EB] py-8 transition-colors sm:grid-cols-12 sm:items-start lg:py-9"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-xs tabular-nums text-[#2563EB]">
                        {strength.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#2563EB] sm:text-2xl">
                        {tStrength.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-[1.7] text-[#475569] sm:text-[15px]">
                        {tStrength.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
