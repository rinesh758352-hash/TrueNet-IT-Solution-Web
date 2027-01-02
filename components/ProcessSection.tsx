'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROCESS_STEPS } from '@/lib/site-data';
import { useLanguage } from '@/components/LanguageProvider';

export default function ProcessSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];
  const tCurrent = t.process.steps[activeIndex] ?? currentStep;

  return (
    <section id="process" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl border-b border-[#E5E7EB] pb-10 text-center">
          <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
            {t.process.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
            {t.process.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#64748B]">
            {t.process.subtitle}
          </p>
        </div>

        {/* Connected Interactive 4-Step Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-0 left-0 hidden h-px bg-[#E5E7EB] lg:block"
          />

          <div
            role="tablist"
            aria-label="Agency workflow steps"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = activeIndex === idx;
              const tStep = t.process.steps[idx] ?? item;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-start rounded-3xl border p-6 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] lg:border-transparent lg:bg-transparent lg:p-0 ${
                    isActive
                      ? 'border-[#2563EB]/30 bg-[#F5F7FA] lg:bg-transparent'
                      : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/25 lg:bg-transparent'
                  }`}
                >
                  {/* Step Node */}
                  <div
                    className={`relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl border font-mono text-sm font-medium tabular-nums transition-all duration-200 ${
                      isActive
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.55)]'
                        : 'border-[#E5E7EB] bg-white text-[#111827] group-hover:border-[#2563EB]/50 group-hover:text-[#2563EB]'
                    }`}
                  >
                    {item.step}
                  </div>

                  <h3
                    className={`mt-6 font-display text-2xl font-bold tracking-[-0.025em] transition-colors ${
                      isActive
                        ? 'text-[#111827]'
                        : 'text-[#111827]/75 group-hover:text-[#111827]'
                    }`}
                  >
                    {tStep.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[#64748B]">
                    {tStep.summary}
                  </p>

                  {/* Active bottom underline marker on desktop */}
                  <span
                    aria-hidden="true"
                    className={`mt-6 hidden h-[2px] w-full origin-left bg-[#2563EB] transition-transform duration-300 lg:block ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Expanded Detail Panel */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F7FA] p-7 sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentStep.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tabular-nums text-[#2563EB]">
                  {t.process.stepPrefix} {currentStep.step} — {tCurrent.title}
                </p>
                <p className="mt-3 text-base leading-[1.7] text-[#111827] sm:text-lg">
                  {tCurrent.details}
                </p>
              </div>
              <div className="border-t border-[#E5E7EB] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <p className="text-xs font-semibold text-[#475569]">
                  {t.process.outputsTitle}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {tCurrent.outputs.map((output) => (
                    <li
                      key={output}
                      className="flex items-center gap-3 text-sm font-medium text-[#111827]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
