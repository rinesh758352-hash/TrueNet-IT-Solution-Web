import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, SERVICES, SITE_CONFIG } from '@/lib/site-data';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Featured Work', href: '#work' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Why Choose TrueNet', href: '#about' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-white pt-16 pb-10 lg:pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-[#111827] transition-colors hover:text-[#2563EB]"
            >
              {SITE_CONFIG.name}
            </a>
            <p className="mt-2 text-sm font-medium text-[#2563EB]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-[1.68] text-[#64748B]">
              Modern websites, thoughtful branding, and performance-focused
              marketing built to help ambitious businesses grow with clarity.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#111827]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#111827]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#111827]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#111827]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#111827]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-[#111827]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                  className="tabular-nums transition-colors hover:text-[#111827]"
                >
                  {SITE_CONFIG.whatsappFormatted}
                </a>
              </li>
              <li>{SITE_CONFIG.website}</li>
              <li>
                <a
                  href={buildWhatsAppUrl({})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  WhatsApp Chat
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>

            <h3 className="mt-7 font-display text-sm font-semibold text-[#111827]">
              Social
            </h3>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#64748B]">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111827]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] pt-7 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.website}</p>
        </div>
      </div>
    </footer>
  );
}
