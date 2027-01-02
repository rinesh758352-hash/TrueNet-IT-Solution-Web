import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Code2,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Megaphone,
  Phone,
  Smartphone,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/lib/site-data';
import { FooterText } from '@/components/LocalizedText';

const SOCIAL_ICON_MAP = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
};

const SERVICE_CATEGORIES = [
  {
    id: 'website-development',
    title: 'Website Development',
    icon: Globe,
    items: [
      'Business Website',
      'E-commerce',
      'Custom Website',
      'Landing Page',
      'WordPress',
      'Website Maintenance',
    ],
  },
  {
    id: 'app-development',
    title: 'App Development',
    icon: Smartphone,
    items: [
      'Android App',
      'iOS App',
      'Cross-Platform App',
      'Custom Mobile App',
      'UI/UX Design',
      'App Maintenance',
    ],
  },
  {
    id: 'software-development',
    title: 'Software Development',
    icon: Code2,
    items: [
      'Custom Software',
      'CRM',
      'ERP',
      'Billing & Inventory',
      'Business Management',
      'Web Applications',
    ],
  },
  {
    id: 'digital-marketing-branding',
    title: 'Digital Marketing & Branding',
    icon: Megaphone,
    items: [
      'Social Media Management',
      'Google & Meta Ads',
      'SEO',
      'Content Creation',
      'Lead Generation',
      'WhatsApp Marketing',
    ],
  },
];

const EXPLORE_COL_1 = [
  { label: 'Services', href: '/#services' },
  { label: 'All Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Case Studies', href: '/#our-work' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Partners', href: '/#clients' },
];

const EXPLORE_COL_2 = [
  { label: 'FAQ', href: '/#contact' },
  { label: 'Blog', href: '/#our-work' },
  { label: 'Locations', href: '/#contact' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E5E7EB] bg-gradient-to-b from-[#FAFCFF] via-white to-[#F8FAFC] pt-16 pb-10 lg:pt-20">
      {/* Subtle architectural top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-40 w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.06)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Band: Brand & Social + Explore (2 cols) + Contact */}
        <div className="grid gap-12 border-b border-[#E5E7EB] pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Social Column */}
          <div className="lg:col-span-4">
            <Link
              href="/#home"
              className="group inline-flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 rounded-xl"
            >
              <Image
                src="/images/truenet-logo-badge.png"
                alt={`${SITE_CONFIG.name} logo`}
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-2xl shadow-[0_10px_24px_-10px_rgba(15,23,42,0.45)] transition-transform duration-200 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-xl font-bold tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#2563EB]">
                  {SITE_CONFIG.name}
                </span>
                <span className="mt-0.5 text-xs font-medium text-[#2563EB]">
                  {SITE_CONFIG.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-[1.7] text-[#64748B]">
              <FooterText k="bio" />
            </p>

            {/* Social Media */}
            <div className="mt-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#64748B] uppercase">
                <FooterText k="socialHeading" />
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SITE_CONFIG.socialLinks.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.iconKey];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-medium text-[#111827] shadow-[0_2px_10px_-6px_rgba(17,24,39,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-[#EFF6FF] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Explore (Separate 2-Column Block) */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-[#111827]">
              <FooterText k="exploreHeading" />
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
              <ul className="space-y-2.5 text-sm text-[#64748B]">
                {EXPLORE_COL_1.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[#2563EB]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5 text-sm text-[#64748B]">
                {EXPLORE_COL_2.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[#2563EB]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-[#111827]">
              <FooterText k="contactHeading" />
            </h3>
            <div className="mt-4 space-y-3 rounded-2xl border border-[#E5E7EB]/90 bg-white/90 p-5 shadow-[0_8px_28px_-18px_rgba(17,24,39,0.12)]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#111827]"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <Mail className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <span className="truncate">{SITE_CONFIG.email}</span>
              </a>

              <a
                href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                className="flex items-center gap-3 text-sm tabular-nums text-[#475569] transition-colors hover:text-[#111827]"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <Phone className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <span>{SITE_CONFIG.whatsappFormatted}</span>
              </a>

              <div className="border-t border-[#F1F5F9] pt-3">
                <a
                  href={buildWhatsAppUrl({})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <FooterText k="whatsappBtn" />
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Band: Services (Separate 4-Category Directory) */}
        <div className="border-b border-[#E5E7EB] py-12 lg:py-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#2563EB] uppercase">
                <FooterText k="servicesEyebrow" />
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[#111827]">
                <FooterText k="servicesHeading" />
              </h3>
            </div>
            <Link
              href="/#services"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
            >
              <FooterText k="viewAllServices" />
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {SERVICE_CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.id} className="group">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <h4 className="font-display text-sm font-semibold tracking-[-0.01em] text-[#111827]">
                      {category.title}
                    </h4>
                  </div>
                  <ul className="space-y-2 border-l border-[#E5E7EB] pl-3.5 text-sm text-[#64748B]">
                    {category.items.map((item) => (
                      <li key={item}>
                        <Link
                          href="/#services"
                          className="transition-colors duration-200 hover:text-[#111827]"
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>© 2027 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#111827]"
            >
              <FooterText k="privacy" />
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#111827]"
            >
              <FooterText k="terms" />
            </Link>
            <a
              href="/sitemap.xml"
              className="transition-colors hover:text-[#111827]"
            >
              <FooterText k="sitemap" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
