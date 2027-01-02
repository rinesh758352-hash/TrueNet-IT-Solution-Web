'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';
import { useLanguage } from '@/components/LanguageProvider';
import LanguageToggle from '@/components/LanguageToggle';

const NAV_LINKS = [
  { key: 'home', href: '#home' },
  { key: 'services', href: '#services' },
  { key: 'ourWork', href: '#our-work' },
  { key: 'about', href: '#about' },
  { key: 'contact', href: '#contact' },
] as const;

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        rafId = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    if (!isHome) {
      return () => {
        window.removeEventListener('scroll', handleScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const sectionToNav: Record<string, string> = {
      home: '#home',
      services: '#services',
      work: '#our-work',
      'our-work': '#our-work',
      comparison: '#about',
      about: '#about',
      process: '#about',
      industries: '#about',
      testimonials: '#about',
      contact: '#contact',
    };
    const elements = Object.keys(sectionToNav)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
              const matchedId = visible[0]?.target?.id;
              if (matchedId && sectionToNav[matchedId]) {
                setActiveHref(sectionToNav[matchedId]);
              }
            },
            {
              rootMargin: '-25% 0px -55% 0px',
              threshold: [0.05, 0.25, 0.5],
            }
          )
        : null;

    if (observer) {
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [isHome]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 liquid-glass-nav ${
        scrolled || mobileOpen ? 'liquid-glass-nav-scrolled' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-10">
        {/* Zone 1: Clean single-line brand logo + wordmark */}
        <Link
          href={isHome ? '#home' : '/'}
          onClick={handleNavClick}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#111827] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 rounded-lg"
        >
          <Image
            src="/images/truenet-logo-badge.png"
            alt={`${SITE_CONFIG.name} logo`}
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0 rounded-xl shadow-[0_4px_12px_-4px_rgba(15,23,42,0.35)]"
            referrerPolicy="no-referrer"
          />
          <span>{SITE_CONFIG.name}</span>
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64748B]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = isHome && activeHref === link.href;
            return (
              <a
                key={link.href}
                href={resolveHref(link.href)}
                className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 rounded-sm ${
                  isActive
                    ? 'text-[#111827]'
                    : 'text-[#64748B] hover:text-[#111827]'
                }`}
              >
                {t.nav[link.key]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#2563EB] origin-left transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher & primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <LanguageToggle compact />
          </div>

          <a
            href={resolveHref('#contact')}
            className="hidden md:inline-flex items-center justify-center rounded-full liquid-glass-btn-primary px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl liquid-glass-btn-secondary text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#E5E7EB] bg-white px-6 py-6 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={resolveHref(link.href)}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center border-b border-[#F5F7FA] text-base font-medium text-[#111827] transition-colors hover:text-[#2563EB]"
                >
                  {t.nav[link.key]}
                </a>
              ))}
              <div className="flex items-center justify-between pt-4 pb-1">
                <span className="text-xs font-medium text-[#64748B]">
                  {t.nav.langLabel}
                </span>
                <LanguageToggle />
              </div>
              <a
                href={resolveHref('#contact')}
                onClick={handleNavClick}
                className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-full liquid-glass-btn-primary px-6 py-3 text-sm font-medium text-white"
              >
                {t.nav.cta}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
