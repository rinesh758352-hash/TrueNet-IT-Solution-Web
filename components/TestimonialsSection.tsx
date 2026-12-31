'use client';

import { motion } from 'motion/react';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '@/lib/site-data';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 border-b border-[#E5E7EB] pb-10 text-center">
          <div>
            <p className="mb-3 font-mono text-xs tabular-nums text-[#2563EB]">
              07. Client Feedback
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111827]">
              Space Reserved for Real Voices.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#64748B]">
              We publish only authentic, verified reviews from businesses we
              have worked with—never placeholder endorsements. Verified client
              feedback will appear here as engagements conclude.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-medium text-[#2563EB] whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 rounded-sm"
          >
            Worked with us? Share feedback
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <motion.div
              key={slot.id}
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex min-h-[240px] flex-col justify-between rounded-3xl border border-dashed border-[#CBD5E1] bg-[#F5F7FA]/60 p-7 lg:p-8"
            >
              <div>
                <div className="flex items-center justify-between text-[#64748B]">
                  <MessageSquareQuote
                    className="h-5 w-5 text-[#2563EB]/70"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs tabular-nums">
                    {slot.slotLabel}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-[1.7] text-[#64748B]">
                  {slot.prompt}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E5E7EB] pt-5">
                <p className="text-sm font-semibold text-[#111827]">
                  {slot.projectTag}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Client review pending publication
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
