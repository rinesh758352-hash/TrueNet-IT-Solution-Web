'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Minus } from 'lucide-react';
import { COMPARISON_ROWS } from '@/lib/site-data';
import { useLanguage } from '@/components/LanguageProvider';

export default function ComparisonSection() {
  const { t } = useLanguage();
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section
      id="comparison"
      className="border-t border-[#E5E7EB]/80 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#2563EB]"
              />
              {t.comparison.badge}
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
              {t.comparison.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-[15px] leading-[1.7] text-[#64748B] sm:text-base lg:ml-auto lg:text-right">
              {t.comparison.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Desktop Three-Column Synchronized Comparison Table */}
        <motion.div
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="hidden overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-white shadow-[0_26px_70px_-38px_rgba(17,24,39,0.2)] md:block"
          onMouseLeave={() => setHoveredRow(null)}
        >
          <div className="overflow-hidden">
            {/* Table Column Headers */}
            <div className="grid md:grid-cols-[0.9fr_1.18fr_1.05fr]">
              {/* Column 1 Header – White */}
              <div className="flex items-center border-b border-[#E5E7EB] bg-white px-7 py-6 lg:px-9">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                  {t.comparison.colDifference}
                </span>
              </div>

              {/* Column 2 Header – Dark #171717 with Electric Blue Accent */}
              <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-[#171717] px-7 py-6 lg:px-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#38BDF8]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.24),transparent_68%)]"
                />
                <div className="relative flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.9)]"
                  />
                  <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                    TrueNet IT Solutions
                  </span>
                </div>
                <span className="relative font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#93C5FD]">
                  {t.comparison.colPartner}
                </span>
              </div>

              {/* Column 3 Header – Soft Cream #FFF9E8 */}
              <div className="flex items-center border-b border-[#EAE0C4] bg-[#FFF9E8] px-7 py-6 lg:px-9">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6D4E]">
                  {t.comparison.colWithout}
                </span>
              </div>
            </div>

            {/* Table Body Rows (Pixel-Aligned Across All 3 Columns) */}
            {COMPARISON_ROWS.map((row, idx) => {
              const isLast = idx === COMPARISON_ROWS.length - 1;
              const isHovered = hoveredRow === row.index;
              const tRow = t.comparison.rows[idx] ?? row;

              return (
                <div
                  key={row.index}
                  onMouseEnter={() => setHoveredRow(row.index)}
                  className="group grid transition-colors duration-200 md:grid-cols-[0.9fr_1.18fr_1.05fr]"
                >
                  {/* Column 1 Cell – White */}
                  <div
                    className={`flex items-center gap-3.5 px-7 py-6 transition-colors duration-200 lg:px-9 ${
                      !isLast ? 'border-b border-[#E5E7EB]' : ''
                    } ${isHovered ? 'bg-[#F8FAFF]' : 'bg-white'}`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors duration-200 ${
                        isHovered ? 'text-[#2563EB]' : 'text-[#64748B]'
                      }`}
                    >
                      {row.index}
                    </span>
                    <span
                      className={`font-display text-[15px] font-semibold tracking-[-0.015em] transition-transform duration-200 lg:text-[16px] ${
                        isHovered
                          ? 'translate-x-0.5 text-[#111827]'
                          : 'text-[#1E293B]'
                      }`}
                    >
                      {tRow.label}
                    </span>
                  </div>

                  {/* Column 2 Cell – Dark #171717 with Electric Blue Accent */}
                  <div
                    className={`relative flex items-start gap-3.5 px-7 py-6 transition-colors duration-200 lg:px-9 ${
                      !isLast ? 'border-b border-white/[0.09]' : ''
                    } ${isHovered ? 'bg-[#1D222B]' : 'bg-[#171717]'}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-[#2563EB] transition-opacity duration-200 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <CheckCircle2
                      aria-hidden="true"
                      className={`mt-0.5 h-5 w-5 shrink-0 text-[#3B82F6] transition-transform duration-200 ${
                        isHovered ? 'scale-110 text-[#60A5FA]' : ''
                      }`}
                    />
                    <p className="text-[14.5px] font-medium leading-[1.58] text-white/95 lg:text-[15px]">
                      {tRow.truenet}
                    </p>
                  </div>

                  {/* Column 3 Cell – Soft Cream #FFF9E8 */}
                  <div
                    className={`flex items-start gap-3.5 px-7 py-6 transition-colors duration-200 lg:px-9 ${
                      !isLast ? 'border-b border-[#EAE0C4]' : ''
                    } ${isHovered ? 'bg-[#FAF1D7]' : 'bg-[#FFF9E8]'}`}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D7C9A3] bg-white/45 text-[#8A7B59]"
                    >
                      <Minus className="h-3 w-3 stroke-[2.2]" />
                    </span>
                    <p className="text-[14.5px] leading-[1.58] text-[#5B523E] lg:text-[15px]">
                      {tRow.withoutStrategy}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="space-y-4 md:hidden">
          {COMPARISON_ROWS.map((row, idx) => {
            const tRow = t.comparison.rows[idx] ?? row;
            return (
              <motion.div
                key={row.index}
                initial={{ y: 12 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white shadow-[0_14px_34px_-24px_rgba(17,24,39,0.22)]"
              >
                {/* White Topic Header */}
                <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] tabular-nums text-[#2563EB]">
                      {row.index}
                    </span>
                    <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[#111827]">
                      {tRow.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
                    {t.comparison.mobileCompare}
                  </span>
                </div>

                {/* Dark TrueNet Row */}
                <div className="relative border-b border-white/10 bg-[#171717] px-5 py-4">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#60A5FA] via-[#2563EB] to-[#38BDF8]"
                  />
                  <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    TrueNet IT Solutions
                  </p>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                    />
                    <p className="text-[14px] font-medium leading-[1.55] text-white/95">
                      {tRow.truenet}
                    </p>
                  </div>
                </div>

                {/* Soft Cream Without a Strategy Row */}
                <div className="bg-[#FFF9E8] px-5 py-4">
                  <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A6D4E]">
                    {t.comparison.colWithout}
                  </p>
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#D7C9A3] bg-white/50 text-[#8A7B59]"
                    >
                      <Minus className="h-2.5 w-2.5 stroke-[2.2]" />
                    </span>
                    <p className="text-[14px] leading-[1.55] text-[#5B523E]">
                      {tRow.withoutStrategy}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
