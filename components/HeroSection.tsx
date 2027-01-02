'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import HeroSculptureFallback from './HeroSculptureFallback';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

const HeroSculpture3D = dynamic(() => import('./HeroSculpture3D'), {
  ssr: false,
  loading: () => <HeroSculptureFallback />,
});

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (motionQuery.matches || connection?.saveData) {
      return;
    }

    const isMobileViewport = window.innerWidth < 768;
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setEnable3D(true);
    };

    if (isMobileViewport) {
      // On mobile, defer heavy WebGL bundle until first interaction to protect TBT & Speed Index
      const opts: AddEventListenerOptions = { passive: true, once: true };
      window.addEventListener('pointerdown', activate, opts);
      window.addEventListener('touchstart', activate, opts);
      window.addEventListener('scroll', activate, opts);
      return () => {
        window.removeEventListener('pointerdown', activate);
        window.removeEventListener('touchstart', activate);
        window.removeEventListener('scroll', activate);
      };
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(activate, { timeout: 1400 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(activate, 350);
    return () => window.clearTimeout(timer);
  }, []);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const accentFloatY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const glassFloatY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-white pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Subtle architectural Swiss grid backdrop */}
      <div
        aria-hidden="true"
        className="swiss-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_65%_35%,black,transparent)]"
      />
      {/* Gentle soft-blue atmospheric wash behind the 3D artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.72)_0%,rgba(219,234,254,0.18)_48%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Asymmetric Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex flex-wrap items-center gap-2 text-sm font-medium text-[#64748B]"
            >
              <span className="text-[#2563EB]">{SITE_CONFIG.tagline}</span>
              <span aria-hidden="true">·</span>
              <span>Digital Agency &amp; Technology</span>
            </motion.p>

            <h1 className="font-display text-[clamp(2.35rem,6.3vw,5.35rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#111827]">
              <motion.span
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block"
              >
                <span className="bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
                  Dikhenge
                </span>{' '}
                <span className="font-semibold text-[#111827]">Tabhi,</span>
              </motion.span>
              <motion.span
                initial={{ y: 18 }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative mt-1 inline-block sm:mt-1.5"
              >
                <span className="bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent">
                  Bikenge!
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-1.5 block h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#DBEAFE]"
                />
              </motion.span>
            </h1>

            <motion.p
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base leading-[1.7] text-[#64748B] sm:text-lg"
            >
              From powerful websites to performance-driven marketing, we help
              ambitious businesses grow in the digital world.
            </motion.p>

            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full liquid-glass-btn-primary px-7 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Start a Project
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#our-work"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full liquid-glass-btn-secondary px-7 py-3.5 text-sm font-medium text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Explore Our Work
                <ArrowDownRight className="h-4 w-4 text-[#64748B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#2563EB]" />
              </a>
            </motion.div>
          </div>

          {/* Right Soft 3D Abstract Geometric Composition */}
          <div className="relative lg:col-span-5">
            <motion.div
              style={{ y: sculptureY }}
              className="relative mx-auto aspect-square w-full max-w-[520px]"
            >
              {/* Primary Soft 3D frosted glass & cobalt prism sculpture */}
              {enable3D ? <HeroSculpture3D /> : <HeroSculptureFallback />}

              {/* Subtle floating glass prism plane - top left */}
              <motion.div
                aria-hidden="true"
                style={{ y: accentFloatY }}
                animate={{ rotate: [0, 2, 0] }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="soft-glass pointer-events-none absolute -top-5 -left-5 hidden h-20 w-20 rounded-2xl sm:block lg:-left-7"
              >
                <div className="h-full w-full rounded-2xl bg-gradient-to-br from-[#DBEAFE]/60 via-white/40 to-transparent" />
              </motion.div>

              {/* Subtle floating blue cube frame - bottom right */}
              <motion.div
                aria-hidden="true"
                style={{ y: glassFloatY }}
                animate={{ rotate: [0, -2.5, 0] }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute -right-4 -bottom-4 hidden h-24 w-24 rounded-3xl border border-[#2563EB]/15 bg-gradient-to-tr from-[#2563EB]/15 via-[#DBEAFE]/45 to-white/60 backdrop-blur-md shadow-[0_24px_48px_-24px_rgba(37,99,235,0.4)] sm:block"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
